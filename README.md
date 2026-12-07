# Fleet Wolf Driver Challenge

A MyGeotab + Geotab Drive add-in that turns a fleet's own safety rules into a driver competition: scores, standings, medals and coaching. Fleet Wolf's own build, made from scratch (not copied from any other product).

## What it does
- **Leaderboard (MyGeotab):** challenge banner with days left, fleet KPIs, a gold/silver/bronze podium and the full standings with score, change, miles, events and badges ("Clean sheet", "Most improved").
- **Needs attention (MyGeotab):** who to coach first, why they were flagged, the one rule to coach on, and a talking point.
- **Driver detail:** click anyone for their score ring, rank, focus, score by rule and latest events.
- **Big screen:** full-screen podium + top 13 for a TV in the dispatch room. Refreshes every 5 minutes. Esc to exit.
- **Driver view (Geotab Drive):** "You are #4 of 13", score ring, medals, "Focus" (the habit worth the most points) and the top drivers, with their own row shown as "You".
- **Challenge settings:** name, dates (week / month / quarter shortcuts), which rules count and their weights (must total 100), score by driver or vehicle, points per event, miles needed to be ranked, and names shown as full, first name + initial, or anonymous (separately for the big screen).

## How the score works
- Everyone starts at 100.
- For each picked rule: events per 100 miles × points per event (default 20) is taken off that rule's 100, never below 0.
- Each rule counts by its weight share. Example: speeding 30%, 1 speeding event per 100 mi → speeding scores 80 → costs 6 points overall.
- Anyone under the miles minimum (default 50) is listed but not ranked.
- "Change" compares with the same number of days just before the challenge.

## Data used (read only)
`Rule`, `User`, `Device`, `ExceptionEvent` (one search per picked rule), `Trip` (miles). Settings are saved in the database as `AddInData` (id `atVux1KFyQAqLJ7lZr-WI-A`) so everyone sees the same challenge. If the user can't write AddInData, settings fall back to that browser.

## Install
1. Create a **public** GitHub repo `fleetwolf-driver-challenge`, add `index.html`, turn on GitHub Pages (main branch, root).
2. MyGeotab: Administration → System → System Settings → Add-Ins → New Add-In, paste `addin-config.json`, save, refresh. Hard refresh (Ctrl+F5) after any push; Pages caches about 10 minutes.
3. Drive: the second item (`DriveAppLink/`) adds "My Driver Score" to Geotab Drive. Drivers need a clearance that can read exception events and trips for the leaderboard to fill in.

## Local preview (made-up data only)
`node demo/preview-server.js`, then:
- Manager: http://127.0.0.1:8801/?demo=1
- Driver: http://127.0.0.1:8801/?demo=1&view=driver
