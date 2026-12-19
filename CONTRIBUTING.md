# Contributing to the India Tech Layoffs Tracker

Use the [report form](https://github.com/Vasu7389/india-tech-layoffs/issues/new?template=report-layoff.yml) or the [correction form](https://github.com/Vasu7389/india-tech-layoffs/issues/new?template=correct-record.yml). A public source link and the company name are enough to start.

## How submissions are reviewed

1. Check that the source identifies a workforce reduction affecting people in India. Prefer a company announcement, filing, or reputable news report. When a company confirms a reduction through a reporter, record the evidence as a reported company statement.
2. Check whether the report describes a new round or adds evidence about a round already in the dataset. Add follow-up coverage to the existing record. Combine affected-worker counts only when the source establishes that the groups are distinct.
3. Record the first reliable public report date and the India-specific count as stated. Leave the count blank in the form if it is unreported, unclear, or worldwide only. Use the correction form for updated figures. Keep candidate identities, contact details, private messages, screenshots, and copied articles out of submissions.
4. The maintainer checks the underlying source and approves submissions before merging. Automated validation checks the format and catches duplicate IDs and source URLs.

To propose a direct edit, update `events.json`, run `node validate.mjs`, and open a pull request with the source link. The Reddit pilot in `posts.json` is separate from the India event dataset.

## Event fields

`events.json` contains `schemaVersion: 1` and an `events` array.

| Field | Meaning |
| --- | --- |
| `id` | Stable ID such as `paypal-2026-08-31-india`. Keep the same ID when correcting an event. |
| `company` | Public company name |
| `sector` | Company sector. Reuse an existing spelling where applicable. |
| `country` | `IN` for workforce reductions that affected workers in India |
| `firstReportedOn` | Date of the earliest public report cited for the row, in `YYYY-MM-DD` |
| `occurredOn` | Explicitly reported event date in `YYYY-MM-DD`, or `null` when unclear |
| `affectedInIndia` | India-specific reported count with a qualifier of `reported` or `approximate`. Use `null` for an uncertain, undisclosed, or global-only count. |
| `sources` | One or more public HTTPS links with `publisher`, `type` and `url` |

Source types are `official_notice`, `company_statement`, `reported_company_statement` and `news_report`. A review checks what the source supports. It does not establish an individual worker's risk.
