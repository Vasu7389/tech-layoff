# Tech Layoff Tracker — Global Open Dataset

Track reported tech layoffs worldwide by company, country, sector, and date. Download source-linked JSON and help keep the dataset accurate by submitting public reports or corrections from any country.

[Browse the data](#tech-layoff-events) · [Download JSON](events.json) · [Report a layoff](https://github.com/Vasu7389/tech-layoff/issues/new?template=report-layoff.yml) · [Open Codinn Layoff Explorer](https://www.codinn.dev/tools/layoff-explorer)

## Tech layoff events

One row represents one reported layoff round. The table shows examples from the starter dataset. Counts apply to the geography shown and retain the precision used in the source.

| First reported | Company | Sector | Geography | Workers affected | Evidence |
| --- | --- | --- | --- | ---: | --- |
| 2026-09-02 | PayPal | Fintech | India | About 220 | [Company statement reported by Investing.com](https://www.investing.com/news/stock-market-news/paypal-cuts-around-600-jobs-in-india-moneycontrol-reports-4886937) |
| 2026-05-05 | Freshworks | Enterprise software | Global | About 500 | [Company announcement](https://www.freshworks.com/theworks/company-news/message-from-ceo-may-2026/) |
| 2026-01-30 | Zupee | Gaming | India | About 200 | [Company statement reported by Inc42](https://inc42.com/buzz/zupee-lays-off-around-200-employees-to-focus-on-short-video-content/) |
| 2025-09-18 | Gameskraft | Gaming | India | 120 | [Company statement reported by Inc42](https://inc42.com/buzz/now-gameskraft-lays-off-120-employees/) |

## Help improve the tracker

**Know of a reported tech layoff? Send one public source link.** Use the [report form](https://github.com/Vasu7389/tech-layoff/issues/new?template=report-layoff.yml) to share the company and its source. Use the [correction form](https://github.com/Vasu7389/tech-layoff/issues/new?template=correct-record.yml) to fix a date, count, or duplicate. The maintainer reviews the evidence before updating the dataset. GitHub credits contributions on their issues and pull requests.

See the [contribution guide](CONTRIBUTING.md) for source criteria, duplicate handling, and how to propose a JSON change.

## Data and methodology

[events.json](events.json) is the public event dataset. See the [data dictionary](CONTRIBUTING.md#event-fields) for the JSON format. Coverage varies by country, date, and source availability. This starter sample can illustrate the dataset structure.

[posts.json](posts.json) is the five-post Reddit pilot used by the current Codinn Layoff Explorer. It illustrates the explorer's filters and is excluded from event counts. Codinn pins a snapshot of this repository and updates it through manual redeploys.

## For recruiters

Codinn plans to let recruiters connect with tech workers who opt in to introductions. The open dataset contains company-level events. Candidate profiles and contact details belong in the opt-in flow on Codinn, where candidates can choose what to share and withdraw their profile.

## License

Project-authored metadata and documentation are available under [CC0 1.0 Universal](https://creativecommons.org/publicdomain/zero/1.0/). The validator is available under the [MIT License](LICENSE). Linked sources remain subject to their respective rights.
