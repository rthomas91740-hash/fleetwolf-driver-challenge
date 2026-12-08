# Fleet Wolf Driver Challenge: owner notes

Running log of notes from the owner, oldest first, with what happened to each.

## 2026-12-07

1. **Idea.** "Can we build our own gamification add in for cheap, maybe reverse engineer another" (AttriX Driver Challenge, attrix.ca blog 2026-11-10).
   - Decision: build our own from scratch with the same kind of features (weighted rules, leaderboard, medals, challenge dates, driver view in Drive, coach-first list, big screen). No code, screens, name or artwork copied.
2. **Go-ahead.** "Yes, start MVP."
   - Status: MVP built 2026-12-07 and tested on made-up demo data only. Not installed in any database yet.
3. **Export and more challenge styles.** "Is there a way to export the challenges. I'd like to also create a few different style challenges.. A Team or Groups challenge. Then a head to head challenge and it creates a schedule similar to maybe baseball or football. a march madness style bracket challenge as well.. I'd like a spot to put the prizes and who is trending towards them.. is there a spot where drivers can track the trending results?"
   - Status: built 2026-12-07 (version 2), tested on demo data. Several challenges can run at once, in four styles: Individual, Teams (custom or from MyGeotab groups), Head-to-head league (weekly round-robin schedule and league table) and Bracket (seeded knockout, byes for top seeds). Each challenge has prizes, a Prizes tab showing who is on track and closest, a Trends tab, Export CSV, Print and Past results. Drivers get a Drive screen with their matchup or bracket status, a "Prize race" and "My trend".
4. **Pick the type first.** "You choose the challenge and then set it… like for the bracket, maybe it's a week score at a time."
   - Status: built. + New challenge now opens on step 1 (pick the type), then step 2 (dates, round length, prizes). Each type starts with sensible defaults. A bracket uses one-week rounds: the higher weekly score moves on.
5. "Room to grow is huge."
6. **Admin override.** "We need to have an administrator override score or something... that way if there's a false positive or something gets counted we can remove."
   - Status: built 2026-12-07, tested on demo data. Remove an event (all challenges), adjust a score ± points (whole challenge or one round), or take someone out of a challenge. Each needs a reason and is logged with who and when (Overrides tab, CSV). Administrator and Supervisor clearances only, unless the setting opens it up. Custom clearances count as not allowed for now.
7. **First install in fleetwolf2: "no options under challenge… this should display driver score and drivers opponents and what's causing drivers score."**
   - Cause not confirmed. fleetwolf2's rules, events and trips read fine through the connector. The add-in only filled the Challenge list after scoring finished, so any error (or a slow load) left it blank.
   - Fixed 2026-12-07: the list and tabs fill in right away, and errors now show on screen in a red box with the message.
   - Added a **Drivers** tab (opens first): one card per driver with score, rank, trend, who they're up against now (league opponent and live score, bracket matchup, team, or the driver just ahead) and "What's costing points" (points lost per rule). Driver details and the Drive screen now show "What's causing the score" with points lost per rule.
8. **Geotab Drive (phone): "The Add-in cannot be installed. Please contact your Administrator."** Page showed, but the Challenge list stayed blank.
   - Cause (likely): Drive never started the add-in. Drive looks the add-in up by a name, and it doesn't seem to be the one MyGeotab uses (`fleetWolfDriverChallenge`).
   - Fixed 2026-12-07 (build `2026-12-07b`): the add-in now answers to any name Drive asks for, start-up errors show in the red box, and after 10 seconds with no start it says so on screen. Build tag shows in the footer. Tested on demo data with a made-up name and a mobile api; not yet confirmed on the phone.
   - **Still failing on the phone after 12-07b.** Randy remembered the same error on the Photo add-in. Its old code (repo `Photo-Add-in`) explains it: Drive runs the add-in's script *before* the page markup is attached, so any page lookup at load time throws and Drive shows "cannot be installed". Ours did that (`document.getElementById('fwChal').addEventListener(...)` at load), and it threw before the add-in ever registered.
   - Fixed in build `2026-12-07c`: nothing touches the page at load; the click handlers are attached in initialize/focus. Tested by loading the script with no page present, then attaching the page and starting it under a made-up name: no error, registered, 4 challenges listed, buttons work. **Rule for every Drive add-in: no page access at load time.**
   - **Confirmed working on Randy's phone in Geotab Drive 2026-12-07 (build 2026-12-07c).**

9. **Points back for good driving, and a golf game.** "Maybe 50 miles no bad stuff bonus, also thinking about adding a golf game... starting at 0, every bad item is 1 point and every good item -1, certain items can't reset for 3 months." Randy chose: bonus first.
   - Built 2026-12-07 (build `2026-12-07d`), tested on demo data in every mode. Clean-driving bonus: +1 per 50 clean miles in a row (any event restarts the count), +1 per clean driving day, +1 at 3 and 5 clean days in a row (then every 5). Averaged per week, max 10, added on top of the score (so clean drivers go over 100). Teams get the average of their drivers' bonuses. Shown on driver cards, driver details, and in Drive with "More bonus in N clean miles". Settings on Scoring & teams: on/off, miles per point, weekly max. On by default.
   - Golf: Randy picked seatbelt, speeding 15+ over and collision as the 3-month items, locked (birdies can't cancel them). Built 2026-12-07 (build `2026-12-07e`), tested on demo data: fifth type "Golf". Par 0, each event in the challenge +1, birdies −1 (same clean-driving items as the bonus, uncapped), lowest wins. Locked items count from the last 90 days (even before the challenge); with any locked strokes a driver can't go below the locked count. Leaderboard, driver cards ("Card"), driver detail, Drive view, big screen, CSV, prizes (place + clean card only). 3-month rules are picked on Scoring & teams (auto by name: seatbelt, collision, speeding with 15+ in the name; near-collision warnings skipped).
   - fleetwolf2 has no "15+ over posted" speeding rule (its "Excessive Speeding" is a flat 75 mph). One needs adding in MyGeotab for that item to count.

## Open items
- [x] Public repo `fleetwolf-driver-challenge` created, pushed and Pages live 2026-12-07.
- [ ] Install in a test database (fleetwolf2) and check: real rule names, events load, AddInData saves.
- [x] Drive item loads in Geotab Drive (confirmed 2026-12-07, build 2026-12-07c).
- [x] Drive shows the driver's own score (confirmed 2026-12-07; fleetwolf2 scores by vehicle; live "December 2026 Challenge", Individual, Dec 1–31, added for testing).
- [x] Installed in fleetwolf2 and working (MyGeotab page name there is `fleet_wolf_driver_challenge`).
- [ ] Decide price as an add-on per vehicle.
- [ ] Later ideas: French, weekly email to managers with the prize race, playoffs after a league season, driver-picked team names, push notification when a matchup flips.
