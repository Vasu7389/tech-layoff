# Contributing

Use the [report form](https://github.com/Vasu7389/tech-layoff/issues/new?template=report-layoff.yml) or [correction form](https://github.com/Vasu7389/tech-layoff/issues/new?template=correct-record.yml). Start with a company name and a public source.

## Review checklist

- Use a company announcement, filing, or reliable news report.
- Add follow-up sources to the existing round. Combine counts only for confirmed distinct groups.
- Match the count to the reported geography. Leave it blank if only a subtotal or no count is available.
- Keep personal details and private material out of submissions.

For a direct edit, update `events.json`, run `node validate.mjs`, and open a pull request. The maintainer approves changes before merging.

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
