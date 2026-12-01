# AUX A/B Test Calculator

A single-page calculator that judges A/B test results by the Suwon Office criteria.
For each activity (test) you enter the test name, site, KPI, and the visitors/visits and KPI events of every group.
Each variation is compared with its control, and the summary can be copied as an image and pasted into an email.

## Suwon Office criteria

A result is recognized as an **official Winner** only when all of these hold:

| Rule | Threshold |
|---|---|
| Events in both groups | more than 100 |
| \|Uplift\| | more than 3% |
| Confidence | 95% or higher |

| Verdict | When |
|---|---|
| `Winner: X` | all three rules are met |
| `Winner: X - Indecisive` | events and uplift are met, confidence is 90% to under 95% |
| `Insufficient Data` | either group has 100 events or fewer |
| `No Winner` | anything else |

- Uplift = (CR_variation − CR_control) / CR_control
- Confidence = (1 − p) × 100%, where p is the two-sided p-value of a two-proportion z-test.
  The math is the same as [abtestguide.com/calc](https://abtestguide.com/calc/) with *two-sided* selected.

The thresholds are in the `RULES` object at the top of the script in `ab-test-calculator.html`.

## Files

| Path | What it is |
|---|---|
| `ab-test-calculator.html` | Source page. Loads html2canvas from cdnjs. |
| `dist/AUX-AB-Test-Calculator-<version>.html` | Distributable single file with html2canvas inlined. Send this one. |
| `build-standalone.js` | Builds the `dist/` file from the source page. |
| `vendor/html2canvas-1.4.1.min.js` | html2canvas 1.4.1 (MIT) used by the build. |

## Distribute

Send the file in `dist/` by email or Teams. It opens in Chrome or Edge with no server, no login, and no network access to script CDNs.
Data typed into the page stays in the browser and is not sent anywhere.

## Release a new version

1. Edit `ab-test-calculator.html` and bump the text of the element with `id="version"` (for example `v1.1 · Updated 2027-01-15`).
2. Build the distributable file:

   ```
   node build-standalone.js
   ```

3. Commit the source change together with the new file in `dist/`.

© 2026 CHQ Analytics UX. All rights reserved.
