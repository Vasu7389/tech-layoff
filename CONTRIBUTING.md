# Contributing to the Tech Layoff Tracker

Use the [report form](https://github.com/Vasu7389/tech-layoff/issues/new?template=report-layoff.yml) or the [correction form](https://github.com/Vasu7389/tech-layoff/issues/new?template=correct-record.yml). Reports from any country are welcome. A public source link and the company name are enough to start.

## How submissions are reviewed

1. Check that the source identifies a workforce reduction and use the geography the source actually describes. Prefer a company announcement, filing, or reputable news report. When a company confirms a reduction through a reporter, record the evidence as a reported company statement.
2. Check whether the report describes a new round or adds evidence about a round already in the dataset. Add follow-up coverage to the existing record. Combine affected-worker counts only when the source establishes that the groups are distinct.
3. Record the first reliable public report date and the count for the reported geography. For a globally reported round, use the global count if the source gives one. If the source gives a regional or country subtotal for a broader round, leave the overall count unknown until documented. Use the correction form for updated figures. Keep candidate identities, contact details, private messages, screenshots, and copied articles out of submissions.
4. The maintainer checks the underlying source and approves submissions before merging. Automated validation checks the format and catches duplicate IDs and source URLs.

To propose a direct edit, update `events.json`, run `node validate.mjs`, and open a pull request with the source link. The Reddit pilot in `posts.json` is separate from the company event dataset.

## Event fields

`events.json` contains `schemaVersion: 2` and an `events` array. Version 2 replaces the country-specific count field in version 1 with `affectedWorkers`.

| Field | Meaning |
| --- | --- |
| `id` | Stable ID such as `freshworks-2026-05-05-global`. Keep the same ID when correcting an event. |
| `company` | Public company name |
| `sector` | Company sector. Reuse an existing spelling where applicable. |
| `country` | Two-letter ISO country code, such as `IN`, `GB`, or `US`, for a report scoped to one country. Use `null` for global, multicountry, or unspecified scope. |
| `firstReportedOn` | Date of the earliest public report cited for the row, in `YYYY-MM-DD` |
| `occurredOn` | Explicitly reported event date in `YYYY-MM-DD`, or `null` when unclear |
| `affectedWorkers` | Count for the scope of the row, with a qualifier of `reported` or `approximate`. Use `null` if the source does not provide a count for that scope. |
| `sources` | One or more public HTTPS links with `publisher`, `type` and `url` |

Source types are `official_notice`, `company_statement`, `reported_company_statement` and `news_report`. A review checks what the source supports. It does not establish an individual worker's risk.
