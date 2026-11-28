// Entry program for make.fun's makefun-x-reposts-02 bounty
// ("Get the most reposts and likes on make.fun's newest X posts").
//
// The entry itself is the set of posts on X named in POSTS.json: fifteen
// quote posts from @0xIdantrn, each answering a different post of
// @makefunai. This program's whole job is to hand that record to the
// grader: it validates POSTS.json at the repository root, then copies it
// into the output directory. Standard library only, Node 22.
//
// In the grader's container the repository sits at /bot and the output
// directory is /output. Outside it, MAKEFUN_BOT_DIR and
// MAKEFUN_OUTPUT_DIR stand in for those two paths:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const MAX_POSTS = 15;
const ACCOUNT = '0xIdantrn';

const source = join(BOT_DIR, 'POSTS.json');

// Read and validate the record before copying anything: a malformed
// POSTS.json should fail here with a clear message, not at the gate.
let raw: string;
try {
  raw = readFileSync(source, 'utf8');
} catch {
  throw new Error(`POSTS.json is missing at ${source}`);
}
let record: unknown;
try {
  record = JSON.parse(raw);
} catch {
  throw new Error('POSTS.json is not valid JSON');
}
const posts = (record as { posts?: unknown } | null)?.posts;
if (!Array.isArray(posts) || posts.length === 0 || posts.length > MAX_POSTS) {
  throw new Error(`POSTS.json must carry a "posts" list of 1 to ${MAX_POSTS} post addresses`);
}
const addressPattern = /^https:\/\/x\.com\/([^/]+)\/status\/(\d+)$/;
for (const post of posts) {
  const match = typeof post === 'string' ? addressPattern.exec(post) : null;
  if (!match) {
    throw new Error(`POSTS.json entry is not an X post address: ${String(post)}`);
  }
  // One entry per person, from the entrant's own account: refuse a record
  // that names anyone else's post.
  if (match[1].toLowerCase() !== ACCOUNT.toLowerCase()) {
    throw new Error(`POSTS.json must name only posts from the entrant account @${ACCOUNT}: ${post}`);
  }
}
// A repeated address scores nothing extra and burns one of the fifteen
// slots, so refuse duplicates outright (compared by status id, which is
// what identifies a post).
const seenIds = new Set<string>();
for (const post of posts as string[]) {
  const id = addressPattern.exec(post)![2];
  if (seenIds.has(id)) {
    throw new Error(`POSTS.json names the same post twice: ${post}`);
  }
  seenIds.add(id);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(source, join(OUTPUT_DIR, 'POSTS.json'));
console.log(`copied ${posts.length} post addresses to ${join(OUTPUT_DIR, 'POSTS.json')}`);
