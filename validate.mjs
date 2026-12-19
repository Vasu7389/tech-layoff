import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const { schemaVersion, posts } = JSON.parse(readFileSync(new URL("./posts.json", import.meta.url), "utf8"));
const eventsDataset = JSON.parse(readFileSync(new URL("./events.json", import.meta.url), "utf8"));
const nonemptyString = (value) => typeof value === "string" && value.trim() !== "";
const validDate = (value) => {
  const date = new Date(value);
  return typeof value === "string" && Number.isFinite(date.valueOf()) && date.toISOString().slice(0, 10) === value;
};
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

  assert.ok(validDate(postedOn), `${id}: invalid post date`);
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

assert.equal(eventsDataset.schemaVersion, 2, "Unexpected events schema version");
assert.ok(Array.isArray(eventsDataset.events), "Expected an events array");
const sourceTypes = ["official_notice", "company_statement", "reported_company_statement", "news_report"];

for (const event of eventsDataset.events) {
  const { id, company, sector, country, firstReportedOn, occurredOn, affectedWorkers, sources } = event;
  assert.ok(nonemptyString(id) && /^[a-z0-9]+(?:-[a-z0-9]+)+$/.test(id), `${id}: invalid event ID`);
  assert.ok(!seen.has(id), `${id}: duplicate event ID`);
  seen.add(id);

  assert.ok(nonemptyString(company) && nonemptyString(sector), `${id}: missing company or sector`);
  assert.ok(country === null || (typeof country === "string" && /^[A-Z]{2}$/.test(country)), `${id}: expected a two-letter country code or null`);
  assert.ok(validDate(firstReportedOn), `${id}: invalid report date`);
  assert.ok(occurredOn === null || validDate(occurredOn), `${id}: invalid event date`);
  if (affectedWorkers !== null) {
    assert.ok(Number.isSafeInteger(affectedWorkers?.count) && affectedWorkers.count > 0, `${id}: invalid affected-worker count`);
    assert.ok(["reported", "approximate"].includes(affectedWorkers.qualifier), `${id}: invalid affected-worker count qualifier`);
  }

  assert.ok(Array.isArray(sources) && sources.length, `${id}: at least one public source is required`);
  const urls = new Set();
  for (const source of sources) {
    const url = URL.parse(source.url);
    assert.ok(url?.protocol === "https:" && !url.username && !url.password, `${id}: invalid source URL`);
    assert.ok(nonemptyString(source.publisher) && sourceTypes.includes(source.type), `${id}: invalid source metadata`);
    assert.ok(!urls.has(url.href), `${id}: duplicate source URL`);
    urls.add(url.href);
  }
}

console.log(`Validated ${posts.length} pilot posts and ${eventsDataset.events.length} layoff events.`);
