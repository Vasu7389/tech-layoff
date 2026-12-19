import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const { schemaVersion, posts } = JSON.parse(readFileSync(new URL("./posts.json", import.meta.url), "utf8"));
const nonemptyString = (value) => typeof value === "string" && value.trim() !== "";
const seen = new Set();

assert.equal(schemaVersion, 1, "Unexpected schema version");
assert.ok(Array.isArray(posts), "Expected a posts array");

for (const post of posts) {
  const { id, source, postUrl, postedOn, role, skills, experience, lastCompany } = post;
  const link = /^https:\/\/www\.reddit\.com\/r\/\w+\/comments\/([a-z0-9]+)\/$/.exec(postUrl);
  assert.equal(source, "reddit", id);
  assert.ok(link && id === `reddit:${link[1]}`, `${id}: invalid source link or ID`);
  assert.ok(!seen.has(id), `${id}: duplicate post`);
  seen.add(id);

  const date = new Date(postedOn);
  assert.ok(
    typeof postedOn === "string" && Number.isFinite(date.valueOf()) && date.toISOString().slice(0, 10) === postedOn,
    `${id}: invalid post date`,
  );
  assert.ok(role === null || nonemptyString(role), `${id}: invalid role`);
  assert.ok(lastCompany === null || nonemptyString(lastCompany), `${id}: invalid last company`);
  assert.ok(Array.isArray(skills) && skills.every(nonemptyString), `${id}: invalid skills`);
  assert.equal(new Set(skills.map((skill) => skill.toLowerCase())).size, skills.length, `${id}: duplicate skills`);

  if (experience !== null) {
    assert.ok(Number.isFinite(experience?.years) && experience.years >= 0, `${id}: invalid experience years`);
    assert.ok(["reported", "approximate", "more_than"].includes(experience.qualifier), `${id}: invalid experience qualifier`);
    assert.ok(nonemptyString(experience.scope), `${id}: missing experience scope`);
  }
}

console.log(`Validated ${posts.length} layoff posts.`);
