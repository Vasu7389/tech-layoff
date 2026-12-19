import { readFileSync, writeFileSync } from "node:fs";
import assert from "node:assert/strict";

const readmeFile = new URL("./README.md", import.meta.url);
const readme = readFileSync(readmeFile, "utf8");
const { posts } = JSON.parse(readFileSync(new URL("./posts.json", import.meta.url), "utf8"));
const marker = /<!-- layoff-accounts:start -->[\s\S]*?<!-- layoff-accounts:end -->/g;
assert.equal([...readme.matchAll(marker)].length, 1, "Expected one layoff accounts section in README.md");

function cell(value) {
  return (value || "Not mentioned")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/[&<>|\\`*_~\[\]!]/g, (character) => `&#${character.charCodeAt(0)};`);
}

function sourceLink(label, value) {
  if (!value) return label;
  const url = new URL(value);
  assert.ok(url.protocol === "https:" && !url.username && !url.password, "Expected a public HTTPS source");
  return `[${label}](<${url.href.replaceAll("|", "%7C")}>)`;
}

const prefixes = { reported: "", approximate: "About ", more_than: "Over " };
const rows = [...posts]
  .sort((a, b) => b.postedOn.localeCompare(a.postedOn) || a.id.localeCompare(b.id))
  .map(({ postedOn, role, skills, experience, lastCompany, source, postUrl, recruiterProfileUrl }) => {
    const experienceText = experience
      ? `${prefixes[experience.qualifier]}${experience.years} ${experience.years === 1 ? "year" : "years"} (${experience.scope})`
      : null;
    const links = [sourceLink(source === "reddit" ? "Reddit" : "Added by user", postUrl)];
    if (recruiterProfileUrl) links.push(sourceLink("Recruiter profile", recruiterProfileUrl));
    const values = [postedOn, role, skills.join(", "), experienceText, lastCompany].map(cell);
    return `| ${[...values, links.join(" · ")].join(" | ")} |`;
  });

const newline = readme.includes("\r\n") ? "\r\n" : "\n";
const section = [
  "<!-- layoff-accounts:start -->",
  "",
  "| Posted | Role | Skills | Experience | Last company | Source |",
  "| --- | --- | --- | --- | --- | --- |",
  ...rows,
  "",
  "<!-- layoff-accounts:end -->",
].join(newline);
const nextReadme = readme.replace(marker, () => section);
if (nextReadme !== readme) writeFileSync(readmeFile, nextReadme);
