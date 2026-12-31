---
title: "Loyalty Points Expiry Tracker"
tagline: "Give it your loyalty accounts and get every points balance and expiry date."
category: "shopping"
type: "skill"
author: "Muse Skills editors"
source_url: "https://github.com/jongouveia/muse-skills/blob/main/src/content/entries/loyalty-points-expiry-tracker.md"
source_verified: false
origin: "directory"
includes:
  - "A table sorted by expiry date, with balance, days remaining, and estimated value"
  - "An act first section naming the three most urgent balances and the next step for each"
  - "A keep alive section for inactivity based programs, with qualifying activity and deadline"
  - "A let it go section for balances too small to use, with the reason stated plainly"
  - "A verify list for missing dates, stale balances, and rules that need a fresh check"
version: "1.0.0"
date_added: "2026-12-31"
safety_notes: "It never logs in to an account, redeems, transfers, buys, or donates points on its own. It copies balances and dates exactly as shown, marks missing dates as not shown, labels cash values as estimates, and points back to the account page for current program rules."
install_prompt: |
  To install the Loyalty Points Expiry Tracker skill, save the skill source below as ~/workspace/skills/loyalty-points-expiry-tracker/SKILL.md, then tell Muse to use it whenever you want your loyalty, airline, hotel, and store points balances sorted by expiry date with a plan for each one.

  --- SOURCE ---
  ---
  name: loyalty-points-expiry-tracker
  description: Track loyalty, airline, hotel, and store points balances with expiry dates, activity rules, and a use or lose plan. Use when the user asks about points expiring, wants loyalty balances in one list, shares account screenshots or statements, or wants to know what to redeem first.
  ---

  ## Purpose
  Points quietly expire while balances sit scattered across airline, hotel, store, and card accounts. This skill gathers every balance the user shares into one deadline sorted list, records how each program expires points, and works out which balances need action first. It separates points that expire on a fixed date from points that stay alive with account activity, and it puts a rough cash value next to each balance so small balances get a fair hearing. Anything not shown in a statement or account page is marked as unverified instead of assumed.

  ## Workflow
  1. Collect the accounts: program name, current balance, expiry date or last activity date, and any statement or screenshot the user shares for each one.
  2. Record the expiry rule for each program as the user states it or as shown in the material provided: fixed date, inactivity window, or no expiry while the account stays open.
  3. Sort by urgency: earliest expiry first, then balances that need qualifying activity soonest, with the days remaining counted from today.
  4. Value each balance: use a redemption the user actually wants when they name one, otherwise show a plain range and label it as an estimate.
  5. Build the action list: redeem, earn, transfer, donate, or let expire on purpose, with the cheapest qualifying activity noted for inactivity based programs.
  6. List what to verify: balances with no date shown, rules that may have changed, and accounts the user mentioned but gave no figures for.

  ## Output Contract
  - A table sorted by expiry date, with program, balance, expiry or last activity date, days remaining, and estimated value.
  - An act first section naming the three most urgent balances and the next step for each.
  - A keep alive section for inactivity based programs, with the qualifying activity and its deadline.
  - A let it go section for balances too small to use, with the reason stated plainly.
  - A verify list covering missing dates, stale balances, and rules that need a fresh check in the account.

  ## Operating Rules
  - Copy balances and dates exactly as shown. If a date is missing, write date not shown and never invent one.
  - Label every cash value as an estimate and show the rate used, since redemption value depends on what the points buy.
  - Never log in to an account, redeem, transfer, buy, or donate points. Deliver the plan and let the user act in their own accounts.
  - Warn before suggesting a purchase just to keep points alive, and compare the cost with the estimated value at stake.
  - Flag program rules that may have changed since the statement date, and point the user to the account page for the current wording.
source: |
  ---
  name: loyalty-points-expiry-tracker
  description: Track loyalty, airline, hotel, and store points balances with expiry dates, activity rules, and a use or lose plan. Use when the user asks about points expiring, wants loyalty balances in one list, shares account screenshots or statements, or wants to know what to redeem first.
  ---

  ## Purpose
  Points quietly expire while balances sit scattered across airline, hotel, store, and card accounts. This skill gathers every balance the user shares into one deadline sorted list, records how each program expires points, and works out which balances need action first. It separates points that expire on a fixed date from points that stay alive with account activity, and it puts a rough cash value next to each balance so small balances get a fair hearing. Anything not shown in a statement or account page is marked as unverified instead of assumed.

  ## Workflow
  1. Collect the accounts: program name, current balance, expiry date or last activity date, and any statement or screenshot the user shares for each one.
  2. Record the expiry rule for each program as the user states it or as shown in the material provided: fixed date, inactivity window, or no expiry while the account stays open.
  3. Sort by urgency: earliest expiry first, then balances that need qualifying activity soonest, with the days remaining counted from today.
  4. Value each balance: use a redemption the user actually wants when they name one, otherwise show a plain range and label it as an estimate.
  5. Build the action list: redeem, earn, transfer, donate, or let expire on purpose, with the cheapest qualifying activity noted for inactivity based programs.
  6. List what to verify: balances with no date shown, rules that may have changed, and accounts the user mentioned but gave no figures for.

  ## Output Contract
  - A table sorted by expiry date, with program, balance, expiry or last activity date, days remaining, and estimated value.
  - An act first section naming the three most urgent balances and the next step for each.
  - A keep alive section for inactivity based programs, with the qualifying activity and its deadline.
  - A let it go section for balances too small to use, with the reason stated plainly.
  - A verify list covering missing dates, stale balances, and rules that need a fresh check in the account.

  ## Operating Rules
  - Copy balances and dates exactly as shown. If a date is missing, write date not shown and never invent one.
  - Label every cash value as an estimate and show the rate used, since redemption value depends on what the points buy.
  - Never log in to an account, redeem, transfer, buy, or donate points. Deliver the plan and let the user act in their own accounts.
  - Warn before suggesting a purchase just to keep points alive, and compare the cost with the estimated value at stake.
  - Flag program rules that may have changed since the statement date, and point the user to the account page for the current wording.
---

Points expire in the background. A hotel balance from a trip two years ago, store points from a holiday shop, and airline miles from a card bonus can all vanish on dates nobody wrote down, and each program plays by different rules. This skill pulls the balances you share into one list sorted by deadline, shows how many days each balance has left, and puts a rough cash value beside it so you can judge what deserves effort. It also separates fixed expiry dates from inactivity rules, because those need different fixes: one needs a redemption, the other may only need a small qualifying activity before the window closes.

## What it includes

- A table sorted by expiry date, with balance, days remaining, and estimated value
- An act first section naming the three most urgent balances and the next step for each
- A keep alive section for inactivity based programs, with qualifying activity and deadline
- A let it go section for balances too small to use, with the reason stated plainly
- A verify list for missing dates, stale balances, and rules that need a fresh check

## Example

A user shares screenshots from five accounts on January 1, 2027 and mentions a planned trip. The hotel points expire on February 10, 2027. The airline statement shows last activity on September 1, 2025, and says miles expire after 18 months with no earning or redemption. The store points expire on April 30, 2027. The cafe and car rental screenshots show no dates, and the cafe screenshot shows a smallest reward of $5 for 500 points.

| Program | Balance | Expiry or last activity date | Days remaining | Estimated value |
| --- | --- | --- | --- | --- |
| Hotel | 24,000 points | Expires February 10, 2027 | 40 | $96 to $168 (estimate at 0.4 to 0.7 cents per point) |
| Airline | 18,500 miles | Last activity September 1, 2025, deadline March 1, 2027 | 59 | $185 to $259 (estimate at 1.0 to 1.4 cents per mile) |
| Store | 900 points | Expires April 30, 2027 | 119 | About $9 (estimate at 1 cent per point) |
| Cafe | 120 points | Date not shown | Date not shown | About $1.20 (estimate at 1 cent per point) |
| Car rental | 300 points | Date not shown | Date not shown | $1.50 to $3 (estimate at 0.5 to 1 cent per point) |

**Act first**

1. Hotel: check the price of one award night near the planned trip, and book it yourself before February 10 if it fits. Compare merchandise only if no night works, since it usually gets a weaker rate.
2. Airline: pick one qualifying activity from the keep alive section and complete it early enough to post by March 1.
3. Store: apply the points to your next regular shop, no later than April 30.

**Keep alive**

- Airline miles: earn or redeem at least once by March 1, 2027. The cheapest option to check is a purchase you already planned, made through the airline's shopping portal. Aim to buy by February 1 to leave time for posting. Do not buy something only to reset the clock without comparing its cost with the $185 to $259 at stake.

**Let it go**

- Cafe points: 120 points is 380 short of the smallest reward, so there is nothing to redeem today. Do not buy extra just to reach it.

**Verify**

- Cafe and car rental: open each account and note the expiry rule and last activity date.
- Hotel: confirm whether booking by February 10 is enough or the stay must happen by then.
- Airline: confirm that portal purchases count as activity and how long they take to post.
- Hotel, airline, and store: check the account page for rule changes before acting.
