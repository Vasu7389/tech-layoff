# Contributing

Use the [report form](https://github.com/Vasu7389/tech-layoff/issues/new?template=report-layoff.yml) or [correction form](https://github.com/Vasu7389/tech-layoff/issues/new?template=correct-record.yml). Start with a company name and a public source.

## Review checklist

- Use a company announcement, filing, or reliable news report.
- Add follow-up sources to the existing round. Combine counts only for confirmed distinct groups.
- Match the count to the reported geography. Leave it blank if only a subtotal or no count is available.
- Keep personal details and private material out of submissions.

For a direct edit, update `events.json`, run `node validate.mjs`, and open a pull request. The maintainer approves changes before merging.

## Share your own layoff

1. Copy [post-template.json](post-template.json) into the `posts` array in [posts.json](posts.json). Keep `source` as `user` and generate a new ID with `node -p "'user:' + require('node:crypto').randomUUID()"`.
2. Replace `postedOn` with the submission date (`YYYY-MM-DD`). Enter your role, skills, experience, and last company. Use `null` for details you prefer to omit and `[]` for skills you leave blank. Experience qualifiers are `reported`, `approximate`, and `more_than`.
3. You can link to your own public account of the layoff in `postUrl`. Add your own public professional profile to `recruiterProfileUrl` only if you want recruiters to contact you through it. Both links are optional. Use HTTPS.
4. Run `node validate.mjs` and open a pull request for review.

Use categories or aliases from [skill-categories.json](skill-categories.json). Add missing aliases there in the same pull request. Known role aliases also count, so UI Engineer appears as Frontend. The table shows the reported experience number. Qualifiers stay in JSON.

The README table updates automatically after posts are merged.

Submit only your own experience. GitHub contributions and their history are public. Share only details you agree to publish and include in Codinn's analysis. Keep email addresses, phone numbers, and private documents out.

Maintainers can add approved social records using `reddit:<postId>`, `linkedin:<activityId>`, or `x:<statusId>`. Use the matching `source` and a direct HTTPS post link without tracking parameters. Leave unreported fields blank as above.

## Event fields

`events.json` contains `schemaVersion: 2` and an `events` array.

| Field | Meaning |
| --- | --- |
| `id` | Stable ID, e.g. `freshworks-2026-05-05-global` |
| `company` | Public company name |
| `sector` | Company sector |
| `country` | Two-letter ISO country code, or `null` for global, multicountry, or unspecified scope |
| `firstReportedOn` | Earliest cited report date, `YYYY-MM-DD` |
| `occurredOn` | Reported event date, `YYYY-MM-DD` or `null` |
| `affectedWorkers` | `count` and `qualifier` (`reported` or `approximate`), or `null` |
| `sources` | One or more public HTTPS links with `publisher`, `type` and `url` |

Source types: `official_notice`, `company_statement`, `reported_company_statement`, `news_report`.
