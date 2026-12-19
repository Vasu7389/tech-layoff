# India Tech Layoffs Tracker — Open Dataset

Track reported tech layoffs in India by company, sector, and date. Download source-linked JSON and help keep the dataset accurate by submitting public reports or corrections.

[Browse the data](#india-tech-layoff-events) · [Download JSON](events.json) · [Report a layoff](https://github.com/Vasu7389/india-tech-layoffs/issues/new?template=report-layoff.yml) · [Open Codinn Layoff Explorer](https://www.codinn.dev/tools/layoff-explorer)

## India tech layoff events

One row represents one reported layoff round affecting workers in India. The table shows examples from the starter dataset. Counts refer to workers in India and retain the precision used in the source.

| First reported | Company | Sector | Workers affected | Evidence |
| --- | --- | --- | ---: | --- |
| 2026-09-02 | PayPal | Fintech | About 220 | [Company statement reported by Investing.com](https://www.investing.com/news/stock-market-news/paypal-cuts-around-600-jobs-in-india-moneycontrol-reports-4886937) |
| 2026-01-30 | Zupee | Gaming | About 200 | [Company statement reported by Inc42](https://inc42.com/buzz/zupee-lays-off-around-200-employees-to-focus-on-short-video-content/) |
| 2025-09-18 | Gameskraft | Gaming | 120 | [Company statement reported by Inc42](https://inc42.com/buzz/now-gameskraft-lays-off-120-employees/) |

## Help improve the tracker

**Know of a reported layoff in India? Send one public source link.** Use the [report form](https://github.com/Vasu7389/india-tech-layoffs/issues/new?template=report-layoff.yml) to share the company and its source. Use the [correction form](https://github.com/Vasu7389/india-tech-layoffs/issues/new?template=correct-record.yml) to fix a date, count, or duplicate. The maintainer reviews the evidence before updating the dataset. GitHub credits contributions on their issues and pull requests.

See the [contribution guide](CONTRIBUTING.md) for source criteria, duplicate handling, and how to propose a JSON change.

## Data and methodology

[events.json](events.json) is the India event dataset. See the [data dictionary](CONTRIBUTING.md#event-fields) for the JSON format. The release contains a starter sample of publicly reported events. Coverage can change with reporting volume and source availability, so compare counts only where the underlying coverage is comparable.

[posts.json](posts.json) is the five-post Reddit pilot used by the current Codinn Layoff Explorer. It illustrates the explorer's filters and is excluded from India event counts. Codinn pins a snapshot of this repository and updates it through manual redeploys.

## For recruiters

Codinn plans to let recruiters connect with tech workers who opt in to introductions. The open dataset contains company-level events. Candidate profiles and contact details belong in the opt-in flow on Codinn, where candidates can choose what to share and withdraw their profile.

## License

Project-authored metadata and documentation are available under [CC0 1.0 Universal](https://creativecommons.org/publicdomain/zero/1.0/). The validator is available under the [MIT License](LICENSE). Linked sources remain subject to their respective rights.
