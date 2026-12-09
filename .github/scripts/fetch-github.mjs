// Saves live data about your GitHub repos to _data/github.json, which index.html and llms.txt read.
// The Pages workflow runs this before every build, including the daily one.
// To run it yourself (Node 18+):  node .github/scripts/fetch-github.mjs
//
// If GitHub can't be reached, it logs a warning and exits normally: the site then
// builds without the live data instead of failing.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const USER = "Sajith22";
const OUT = "_data/github.json";
const token = process.env.GITHUB_TOKEN; // set in GitHub Actions: 1,000 requests an hour instead of 60

async function api(path) {
  const res = await fetch(`https://api.github.com${path}`, {
    headers: {
      Accept: "application/vnd.github+json",
      "X-GitHub-Api-Version": "2022-11-28",
      "User-Agent": "portfolio-build",
      ...(token && { Authorization: `Bearer ${token}` }),
    },
  });
  if (!res.ok) throw new Error(`GitHub API ${path} → ${res.status} ${res.statusText}`);
  return res.json();
}

const slim = (r) => ({
  key: r.full_name.toLowerCase(),
  name: r.name,
  full_name: r.full_name,
  url: r.html_url,
  description: r.description ?? "",
  homepage: r.homepage ?? "",
  language: r.language ?? "",
  topics: r.topics ?? [],
  stars: r.stargazers_count,
  pushed_at: r.pushed_at,
  fork: r.fork,
  archived: r.archived,
});

try {
  const own = (await api(`/users/${USER}/repos?type=owner&sort=pushed&per_page=100`)).map(slim);
  const repos = Object.fromEntries(own.map((r) => [r.key, r]));

  // Repos of other owners that projects.yml links to, such as team projects
  const yml = readFileSync("_data/projects.yml", "utf8");
  const linked = [...yml.matchAll(/https:\/\/github\.com\/([\w.-]+)\/([\w.-]+)/g)].map((m) => `${m[1]}/${m[2]}`.toLowerCase());
  const others = [...new Set(linked)].filter((k) => !repos[k]);
  for (const r of await Promise.allSettled(others.map((k) => api(`/repos/${k}`)))) {
    if (r.status === "fulfilled") repos[r.value.full_name.toLowerCase()] = slim(r.value);
  }

  // Your own repos, newest push first; index.html picks the "Recently updated" ones from these
  const recent = own.filter((r) => !r.fork && !r.archived).sort((a, b) => b.pushed_at.localeCompare(a.pushed_at));

  mkdirSync("_data", { recursive: true });
  writeFileSync(OUT, JSON.stringify({ generated_at: new Date().toISOString(), repos, recent }, null, 2) + "\n");
  console.log(`Saved ${Object.keys(repos).length} repos to ${OUT}`);
} catch (err) {
  console.warn(`::warning::Building without live GitHub data: ${err.message}`);
}
