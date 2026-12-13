import "server-only";
import { createHash } from "crypto";
import fs from "fs";
import path from "path";

/**
 * Plugin release registry — the single source of truth for what the dashboard
 * offers suppliers.
 *
 * Why this exists: the version used to be a hardcoded literal in the client
 * component, and it drifted. The dashboard kept offering 1.0.4 for a week
 * after 1.0.5 shipped, so every supplier downloaded a build without the
 * async-reporting fixes. Nothing in the code compared the literal to what was
 * actually on disk, so nothing could catch it.
 *
 * Now the release is DISCOVERED:
 *   1. Scan public/downloads for viralpeps-affiliate-<semver>.zip
 *   2. Pick the highest semver
 *   3. Read the real version + metadata out of the plugin header inside the zip
 *      (define('VIRALPEPS_AFFILIATE_VERSION', '...')) and cross-check it
 *   4. Return filename, size, sha256, released date and install steps
 *
 * Publishing a new release is therefore just: drop the new zip in
 * public/downloads/. No code change, no deploy-time constant to remember.
 *
 * If the zip's internal header disagrees with the filename, the filename wins
 * and `warnings` carries the mismatch so it is visible rather than silent.
 */

export const PLUGIN_DIR = path.join(process.cwd(), "public", "downloads");
const PLUGIN_PREFIX = "viralpeps-affiliate-";
const PLUGIN_SUFFIX = ".zip";

export interface PluginRelease {
  /** Semver found in the filename, e.g. "1.0.5". */
  version: string;
  /** Filename only, e.g. "viralpeps-affiliate-1.0.5.zip". */
  file: string;
  /** Public URL path, e.g. "/downloads/viralpeps-affiliate-1.0.5.zip". */
  url: string;
  sizeBytes: number;
  sizeLabel: string;
  sha256: string;
  /** mtime of the zip — when the release was dropped in. */
  releasedAt: string;
  /** Set when the plugin header inside the zip disagrees with the filename. */
  warnings: string[];
}

export interface PluginRegistry {
  /** Newest release, or null when no zip is present. */
  latest: PluginRelease | null;
  /** All releases, newest first. */
  all: PluginRelease[];
}

function compareSemver(a: string, b: string): number {
  const pa = a.split(".").map((n) => parseInt(n, 10) || 0);
  const pb = b.split(".").map((n) => parseInt(n, 10) || 0);
  const len = Math.max(pa.length, pb.length);
  for (let i = 0; i < len; i++) {
    const d = (pa[i] ?? 0) - (pb[i] ?? 0);
    if (d !== 0) return d;
  }
  return 0;
}

function sizeLabel(bytes: number): string {
  if (bytes >= 1024 * 1024) return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
  if (bytes >= 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${bytes} B`;
}

/**
 * Extract the plugin version declared inside the zip's main PHP file.
 * Reads the zip central directory directly — no unzip binary or dependency
 * needed, and it never writes to disk.
 */
function versionFromZip(zipPath: string): { version: string | null; file: string | null } {
  let buf: Buffer;
  try {
    buf = fs.readFileSync(zipPath);
  } catch {
    return { version: null, file: null };
  }

  // Locate End Of Central Directory record (signature 0x06054b50).
  let eocd = -1;
  for (let i = buf.length - 22; i >= Math.max(0, buf.length - 66000); i--) {
    if (buf.readUInt32LE(i) === 0x06054b50) {
      eocd = i;
      break;
    }
  }
  if (eocd < 0) return { version: null, file: null };

  const entryCount = buf.readUInt16LE(eocd + 10);
  let ptr = buf.readUInt32LE(eocd + 16); // start of central directory

  for (let i = 0; i < entryCount; i++) {
    if (ptr + 46 > buf.length || buf.readUInt32LE(ptr) !== 0x02014b50) break;
    const method = buf.readUInt16LE(ptr + 10);
    const compSize = buf.readUInt32LE(ptr + 20);
    const nameLen = buf.readUInt16LE(ptr + 28);
    const extraLen = buf.readUInt16LE(ptr + 30);
    const commentLen = buf.readUInt16LE(ptr + 32);
    const localOffset = buf.readUInt32LE(ptr + 42);
    const name = buf.toString("utf8", ptr + 46, ptr + 46 + nameLen);
    ptr += 46 + nameLen + extraLen + commentLen;

    if (!name.endsWith(".php")) continue;
    if (name.includes("/includes/")) continue;

    // Local file header → data start.
    if (buf.readUInt32LE(localOffset) !== 0x04034b50) continue;
    const lNameLen = buf.readUInt16LE(localOffset + 26);
    const lExtraLen = buf.readUInt16LE(localOffset + 28);
    const dataStart = localOffset + 30 + lNameLen + lExtraLen;
    if (dataStart + compSize > buf.length) continue;

    let data: Buffer;
    try {
      const raw = buf.subarray(dataStart, dataStart + compSize);
      if (method === 0) data = raw;
      else if (method === 8) data = require("zlib").inflateRawSync(raw);
      else continue;
    } catch {
      continue;
    }

    const head = data.toString("utf8", 0, Math.min(data.length, 4096));
    // Two places carry the version: the `define('VP_AFF_VERSION', ...)` constant
    // and the WordPress plugin header line `* Version: x.y.z`. Try both.
    const m =
      head.match(/define\s*\(\s*['"]VP_AFF_VERSION['"]\s*,\s*['"]([0-9]+\.[0-9]+\.[0-9]+)['"]/) ||
      head.match(/^\s*\*?\s*Version:\s*([0-9]+\.[0-9]+\.[0-9]+)\s*$/m);
    return { version: m ? m[1] : null, file: name };
  }
  return { version: null, file: null };
}

let cache: { at: number; value: PluginRegistry } | null = null;
const CACHE_MS = 60_000;

/**
 * Discover every published plugin release. Cached for 60s so a page render
 * does not re-read and hash the zip on every request, but a newly dropped zip
 * still appears without a redeploy.
 */
export function getPluginRegistry(): PluginRegistry {
  if (cache && Date.now() - cache.at < CACHE_MS) return cache.value;

  let names: string[] = [];
  try {
    names = fs.readdirSync(PLUGIN_DIR);
  } catch {
    names = [];
  }

  const releases: PluginRelease[] = [];
  for (const name of names) {
    if (!name.startsWith(PLUGIN_PREFIX) || !name.endsWith(PLUGIN_SUFFIX)) continue;
    const version = name.slice(PLUGIN_PREFIX.length, name.length - PLUGIN_SUFFIX.length);
    if (!/^\d+\.\d+\.\d+$/.test(version)) continue; // skip 1.0.4-copy, -beta, etc.

    const full = path.join(PLUGIN_DIR, name);
    let stat: fs.Stats;
    try {
      stat = fs.statSync(full);
    } catch {
      continue;
    }

    const warnings: string[] = [];
    const inside = versionFromZip(full);
    if (inside.version && inside.version !== version) {
      warnings.push(
        `Filename says ${version} but the plugin header inside the zip says ${inside.version}. Suppliers installing this file will show version ${inside.version} in WordPress. Rename or rebuild the zip.`
      );
    } else if (!inside.version) {
      warnings.push(
        `Could not read VIRALPEPS_AFFILIATE_VERSION from the plugin header inside ${name} — WordPress may report an unknown version.`
      );
    }

    let sha256 = "";
    try {
      sha256 = createHash("sha256").update(fs.readFileSync(full)).digest("hex");
    } catch {
      /* hash is best-effort */
    }

    releases.push({
      version,
      file: name,
      url: `/downloads/${name}`,
      sizeBytes: stat.size,
      sizeLabel: sizeLabel(stat.size),
      sha256,
      releasedAt: stat.mtime.toISOString(),
      warnings,
    });
  }

  releases.sort((a, b) => compareSemver(b.version, a.version));

  const value: PluginRegistry = {
    latest: releases[0] ?? null,
    all: releases,
  };
  cache = { at: Date.now(), value };
  return value;
}
