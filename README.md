# Layoff Data

A structured index of first-person layoff posts for the [Codinn Layoff Explorer](https://www.codinn.dev/tools/layoff-explorer). The seed data consists of five manually reviewed Reddit posts. It describes what the authors shared and should be used as a sample of accounts.

## Data format

`posts.json` contains a `schemaVersion` and a `posts` array. Each record has these fields:

| Field | Meaning |
| --- | --- |
| `id` | Stable identifier in the form `reddit:<post-id>` |
| `source` | Platform identifier, currently `reddit` |
| `postUrl` | Canonical public link to the original post |
| `postedOn` | Date the post was published, in `YYYY-MM-DD` format |
| `role` | Role at the time of layoff, or `null` |
| `skills` | Array of skills or tools mentioned in the author's own description of their work, or an empty array |
| `experience` | Reported years of experience with a `scope` and a `qualifier`, or `null` |
| `lastCompany` | Employer that laid the author off, if they name it, or `null` |

Use `reported` for a number without a qualifier, `approximate` for "about" or "roughly", and `more_than` for "over" or "more than". The `scope` records the kind of experience described. Convert months to fractional years if needed. Time at one employer is distinct from experience in a field.

## Contributing

1. Use a public, first-person account of an actual layoff. For contributions involving another author, confirm permission to include the link and annotations. Exclude rumors, company announcements and comments.
2. Add one record to `posts.json`. Check for duplicates and cross-posts. Reuse existing skill spellings, and leave missing fields empty or null as documented above. Read the post itself and use only facts the original author states about their own work.
3. Keep post bodies, usernames, contact information and unrelated personal details out of the dataset.
4. Run `node validate.mjs` and open a pull request. To request a correction or removal, open an issue with the record ID and avoid including personal details.

## License

The project-authored metadata and documentation are available under [CC0 1.0 Universal](https://creativecommons.org/publicdomain/zero/1.0/). The validator is available under the [MIT License](LICENSE). The linked posts remain subject to their respective rights.
