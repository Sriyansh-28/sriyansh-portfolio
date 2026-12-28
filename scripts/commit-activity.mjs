// Counts commits per day on the default branch of every public repository and
// writes constants/commit-activity.json, which the GitHub section draws.
//
//   node scripts/commit-activity.mjs              # asks GitHub for the repositories
//   node scripts/commit-activity.mjs repo1 repo2  # or name them yourself
import { execFile } from "node:child_process";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { promisify } from "node:util";

const OWNER = "Sriyansh-28";
const WEEKS = 53;
const git = promisify(execFile);

async function publicRepos() {
  const res = await fetch(`https://api.github.com/users/${OWNER}/repos?per_page=100`);
  if (!res.ok) throw new Error(`GitHub answered ${res.status}`);
  return (await res.json()).filter((r) => !r.fork).map((r) => r.name);
}

const repos = process.argv.length > 2 ? process.argv.slice(2) : await publicRepos();

const today = new Date().toISOString().slice(0, 10);
const start = new Date(`${today}T00:00:00Z`);
start.setUTCDate(start.getUTCDate() - start.getUTCDay() - (WEEKS - 1) * 7);
const from = start.toISOString().slice(0, 10);

const days = {};
const dir = await mkdtemp(join(tmpdir(), "commits-"));
try {
  for (const repo of repos) {
    const path = join(dir, repo);
    await git("git", [
      "clone", "-q", "--bare", "--single-branch", "--filter=tree:0",
      `https://github.com/${OWNER}/${repo}`, path,
    ]);
    const { stdout } = await git("git", ["-C", path, "log", "--format=%as"]);
    for (const day of stdout.split("\n")) {
      if (day >= from && day <= today) days[day] = (days[day] ?? 0) + 1;
    }
  }
} finally {
  await rm(dir, { recursive: true, force: true });
}

const total = Object.values(days).reduce((sum, n) => sum + n, 0);
const sorted = Object.fromEntries(Object.entries(days).sort());
const out = { from, to: today, weeks: WEEKS, repos: repos.length, total, days: sorted };
await writeFile(
  new URL("../constants/commit-activity.json", import.meta.url),
  JSON.stringify(out, null, 2) + "\n"
);
console.log(`${total} commits in ${repos.length} repositories since ${from}`);
