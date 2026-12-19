const categories = require("./skill-categories.json");

const skillKey = (label) => label.trim().toLowerCase().replace(/[-\s]+/g, " ");
const categoriesByAlias = new Map();

for (const [category, aliases] of Object.entries(categories)) {
  for (const label of [category, ...aliases]) {
    const key = skillKey(label);
    const existing = categoriesByAlias.get(key);
    if (existing && existing !== category) {
      throw new Error(`Skill alias "${label}" maps to both "${existing}" and "${category}"`);
    }
    categoriesByAlias.set(key, category);
  }
}

const skillCategory = (label) => typeof label === "string" ? categoriesByAlias.get(skillKey(label)) : undefined;
const columns = ["Posted", "Skills", "Experience (years)", "Last Company", "Source"];
const missingValue = "-";
const sourceLabels = { reddit: "Reddit", linkedin: "LinkedIn", x: "X", user: "Added by user" };

function toTablePost(post) {
  const skills = [...new Set([...post.skills, post.role].map(skillCategory).filter(Boolean))].sort();
  return {
    id: post.id,
    postedOn: post.postedOn,
    skills,
    years: post.experience?.years ?? null,
    lastCompany: post.lastCompany?.trim().replace(/\s+/g, " ") ?? null,
    sourceLabel: sourceLabels[post.source],
    postUrl: post.postUrl,
    recruiterProfileUrl: post.recruiterProfileUrl ?? null,
  };
}

module.exports = { columns, missingValue, skillCategory, toTablePost };
