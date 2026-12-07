# Fleet Wolf Driver Challenge

A MyGeotab + Geotab Drive add-in that turns a fleet's own safety rules into driver competitions: scores, standings, leagues, brackets, prizes and coaching. Fleet Wolf's own build, made from scratch (not copied from any other product).

## Challenge types
Pick the type first (**+ New challenge**, step 1), then set dates, round length and prizes (step 2). Several challenges can run at once.
- **Individual:** every driver for themselves; highest score wins.
- **Teams:** custom teams or teams made from MyGeotab groups. Team score uses all members' miles and events together.
- **Head-to-head league:** a round-robin schedule like a season (one round per week by default). The higher score that round wins the matchup. League table with W-L-T, win %, average round score and streak.
- **Bracket:** seeded knockout, March Madness style. One round per week by default; the higher weekly score moves on, ties go to the better seed. Top seeds get byes. Size: everyone, or top 4 / 8 / 16 / 32 / 64. The end date is set by the number of rounds.
- Head-to-head and bracket can be played by drivers or by teams. Entrants are drawn and seeded automatically when the challenge starts, from the scores just before it.

## Manager screens (MyGeotab)
- **Standings / League table / Bracket** for the selected challenge, with podium, medals, badges ("Clean sheet", "Most improved") and a trend line per entrant.
- **Schedule** (league): every round's matchups and results.
- **Trends:** each entrant's score by round, overall score and momentum ("Rising", "Steady", "Falling"), hottest first.
- **Prizes:** each prize, who is on track now and who is closest, with their trend. "Save results" stores winners in **Past results**.
- **Needs attention:** which drivers to coach first, and why.
- **Challenge settings:** style, name, dates, round length, players, bracket size, prizes. Duplicate or delete.
- **Scoring & teams:** rules and weights, points per event, miles per week to be ranked, how names show, and team setup.
- **Export CSV** (standings, rule counts, weekly scores, league schedule, bracket, prizes), **Print**, and **Big screen** for a dispatch TV.

## Admin overrides
For false positives and other fixes. Only Administrator and Supervisor clearances get the controls (a setting can open it to anyone who can open the page in MyGeotab). Drivers never see them.
- **Remove an event:** in any driver's details, click Remove next to the event and give a reason. It stops counting in every challenge (rounds, matchups and brackets rescore) and can be restored.
- **Adjust a score:** ± points for the whole challenge, or for one round in a league or bracket (which can flip a matchup). Shows an "Adjusted" tag on the leaderboard.
- **Take someone out of a challenge** (leave, new hire) and put them back later. In a league or bracket they lose their remaining matchups.
- Everything is logged with the reason, who did it and when, on the **Overrides** tab and in the CSV export.

## Driver screen (Geotab Drive: "My Driver Score")
- Chips to switch between running challenges.
- Their own score, rank and medals. For a league: this week's matchup (you vs opponent, live scores), record, streak and next opponent. For a bracket: still in or knocked out, and the current matchup. For teams: the team's rank, plus how the driver's own score helps the team.
- **Prize race:** where they stand for every prize ("1.5 points behind 3rd", "0.1 to go for 95").
- **My trend:** score each round, momentum, the one habit to focus on, and score by rule.
- Standings, league table or bracket, with their own row highlighted as "You".

## Prize types
Finishing place (or champion / runner-up for a bracket) · Score at or above a number · Most improved · Clean sheet (no events) · Best score each round ("Driver of the week").

## How the score works
- Everyone starts at 100.
- For each picked rule: events per 100 miles × points per event (default 20) is taken off that rule's 100, never below 0.
- Each rule counts by its weight share. Example: speeding 30%, 1 speeding event per 100 mi → speeding scores 80 → costs 6 points overall.
- To be ranked you need the miles-per-week minimum (default 50) for the time covered. In a round you don't reach it, you have no score and lose that matchup.
- "Change" compares with the period just before the challenge. "Momentum" compares the last 7 days with the whole challenge.

## Data used (read only)
`Rule`, `User`, `Device`, `Group`, `ExceptionEvent` (one search per picked rule), `Trip` (miles). Saved data lives in the database as `AddInData` (id `atVux1KFyQAqLJ7lZr-WI-A`): one record for scoring and teams, one per challenge (including its adjustments), one per saved result, and one per removed event. Everyone in the database sees the same challenges. If the user can't write AddInData, saved data falls back to that browser.

## Install
1. Public GitHub repo `fleetwolf-driver-challenge`, GitHub Pages on (main, root). Live at https://rthomas91740-hash.github.io/fleetwolf-driver-challenge/index.html
2. MyGeotab: Administration → System → System Settings → Add-Ins → New Add-In, paste `addin-config.json`, save, refresh. Hard refresh (Ctrl+F5) after any push; Pages caches about 10 minutes.
3. Drive: the second item (`DriveAppLink/`) adds "My Driver Score" to Geotab Drive. Drivers need a clearance that can read exception events and trips for the leaderboards to fill in.

## Local preview (made-up data only)
`node demo/preview-server.js`, then:
- Manager: http://127.0.0.1:8801/?demo=1
- Driver: http://127.0.0.1:8801/?demo=1&view=driver

The demo has one challenge of each type.
