---
title: "Library Hold Tracker"
tagline: "Track library holds, due dates, and pickup deadlines so nothing comes back late."
category: "productivity"
type: "skill"
author: "Muse Skills editors"
source_url: "https://github.com/jongouveia/muse-skills/blob/main/src/content/entries/library-hold-tracker.md"
source_verified: false
origin: "directory"
includes:
  - "A deadline list sorted soonest first, with title, status, branch, and date"
  - "A this week action list: pickups to make, renewals to place, returns to drop off"
  - "A renew or return call for each item near its due date, with renewals left"
  - "A conflict flag list for clashing deadlines, branches, and trips"
  - "A finished list with a short note per item to guide future holds"
version: "1.0.0"
date_added: "2026-12-21"
safety_notes: "It never asks for a library card number, PIN, or password, never logs in to a library account, and never places holds, renews items, or pays fines on the user's behalf. It works only from the list and dates the user provides."
install_prompt: |
  To install the Library Hold Tracker skill, save the skill source below as ~/workspace/skills/library-hold-tracker/SKILL.md, then tell Muse to use it whenever you borrow, request, or return library items and want the deadlines kept straight.

  --- SOURCE ---
  ---
  name: library-hold-tracker
  description: Track library holds, checked out items, due dates, renewals, and pickup deadlines. Use when the user wants to know what is due back, which hold is ready to pick up, whether to renew or return an item, or wants a reading queue sorted by deadline.
  ---

  ## Purpose
  Library fines and missed holds rarely come from carelessness. They come from three dates living in three places: a hold ready notice in email, a due date on a receipt, and a renewal limit nobody wrote down. This skill keeps every borrowed and requested item in one list, sorted by the date that matters next, and flags the decisions that have a deadline: pick this up by Friday, renew or return this by Tuesday, this one cannot renew because someone else is waiting.

  ## Workflow
  1. Collect the current list: title, format (book, audiobook, ebook, movie), status (on hold, ready for pickup, checked out), and the date that applies, either the pickup deadline or the due date. Note the branch for pickup items.
  2. Ask about renewals: how many renewals each checked out item has left, and whether the library blocks renewal when a hold queue exists. Mark unknown values as unknown rather than assuming.
  3. Sort everything by next deadline and group it into act this week, act next week, and no action yet.
  4. For each checked out item near its due date, lay out the choice: renew if renewals remain and no hold blocks it, return if finished, or finish fast if neither works. Show the new due date a renewal would give.
  5. For each ready hold, show the pickup branch, the pickup deadline, and what happens if it lapses, including whether the user goes back in the queue.
  6. Flag conflicts: two holds ready at different branches in the same week, a due date landing during a trip, or more items due than the user can finish.
  7. Keep a finished list with a one line note per item, so the next hold request starts from what the user actually liked.

  ## Output Contract
  - A deadline list sorted soonest first, with title, status, branch, and the date that matters.
  - A this week action list: pickups to make, renewals to place, and returns to drop off.
  - A renew or return call for each item near its due date, with the math on renewals left.
  - A conflict flag list for clashing deadlines, branches, and trips.
  - A finished list with a short note per item to guide future holds.

  ## Operating Rules
  - Never ask for a library card number, PIN, or account password, and never log in to a library account. Work only from the list the user provides.
  - Never pay a fine, place a hold, or renew an item on the user's behalf. Draft the action list and let the user do it in their own account.
  - Treat every date as user provided. If a due date or pickup deadline is missing, ask for it instead of estimating library policy.
  - State fine amounts only when the user gives the rate. Otherwise say a late fee may apply and name the days at risk.
  - Keep children's cards and family members' items in separate sections when the user tracks more than one card, so deadlines never blur together.
source: |
  ---
  name: library-hold-tracker
  description: Track library holds, checked out items, due dates, renewals, and pickup deadlines. Use when the user wants to know what is due back, which hold is ready to pick up, whether to renew or return an item, or wants a reading queue sorted by deadline.
  ---

  ## Purpose
  Library fines and missed holds rarely come from carelessness. They come from three dates living in three places: a hold ready notice in email, a due date on a receipt, and a renewal limit nobody wrote down. This skill keeps every borrowed and requested item in one list, sorted by the date that matters next, and flags the decisions that have a deadline: pick this up by Friday, renew or return this by Tuesday, this one cannot renew because someone else is waiting.

  ## Workflow
  1. Collect the current list: title, format (book, audiobook, ebook, movie), status (on hold, ready for pickup, checked out), and the date that applies, either the pickup deadline or the due date. Note the branch for pickup items.
  2. Ask about renewals: how many renewals each checked out item has left, and whether the library blocks renewal when a hold queue exists. Mark unknown values as unknown rather than assuming.
  3. Sort everything by next deadline and group it into act this week, act next week, and no action yet.
  4. For each checked out item near its due date, lay out the choice: renew if renewals remain and no hold blocks it, return if finished, or finish fast if neither works. Show the new due date a renewal would give.
  5. For each ready hold, show the pickup branch, the pickup deadline, and what happens if it lapses, including whether the user goes back in the queue.
  6. Flag conflicts: two holds ready at different branches in the same week, a due date landing during a trip, or more items due than the user can finish.
  7. Keep a finished list with a one line note per item, so the next hold request starts from what the user actually liked.

  ## Output Contract
  - A deadline list sorted soonest first, with title, status, branch, and the date that matters.
  - A this week action list: pickups to make, renewals to place, and returns to drop off.
  - A renew or return call for each item near its due date, with the math on renewals left.
  - A conflict flag list for clashing deadlines, branches, and trips.
  - A finished list with a short note per item to guide future holds.

  ## Operating Rules
  - Never ask for a library card number, PIN, or account password, and never log in to a library account. Work only from the list the user provides.
  - Never pay a fine, place a hold, or renew an item on the user's behalf. Draft the action list and let the user do it in their own account.
  - Treat every date as user provided. If a due date or pickup deadline is missing, ask for it instead of estimating library policy.
  - State fine amounts only when the user gives the rate. Otherwise say a late fee may apply and name the days at risk.
  - Keep children's cards and family members' items in separate sections when the user tracks more than one card, so deadlines never blur together.
---

A hold ready notice sits in email, a due date sits on a receipt, and the renewal limit sits nowhere at all, which is how a book you meant to renew turns into a late fee and a hold you waited months for goes back on the shelf. This skill keeps every borrowed and requested item in one deadline sorted list, shows what needs action this week, and makes the renew or return call for each item before the date arrives. It flags the clashes too: two pickups at different branches, a due date in the middle of a trip, or three books due the same week you can only finish one.

## What it includes

- A deadline list sorted soonest first, with title, status, branch, and date
- A this week action list: pickups to make, renewals to place, returns to drop off
- A renew or return call for each item near its due date, with renewals left
- A conflict flag list for clashing deadlines, branches, and trips
- A finished list with a short note per item to guide future holds

## Example

On Tuesday, March 2, a reader pastes in their current list: two novels checked out, one audiobook hold ready for pickup, a cookbook hold still third in line, and one book just returned. They add that each novel has one renewal left, that a renewal runs 21 days, that the library blocks renewal when someone is waiting (true for Harbor Lights, not for The Salt Road), and that they are away March 15 to 19. The skill replies with:

**Deadlines, soonest first**

- Night Ferry (audiobook): ready for pickup, Main, pick up by Thursday, March 4
- Harbor Lights (novel): checked out, Main, due Friday, March 5
- The Salt Road (novel): checked out, Eastside, due Friday, March 12
- Weeknight Bread (cookbook): on hold, third in line, Eastside, no date yet

**This week**

- Pickups: Night Ferry at Main by Thursday
- Renewals: none
- Returns: Harbor Lights to Main by Friday

**Renew or return**

- Harbor Lights: return. One renewal left, but the waiting hold blocks it, so finish by Friday or return it unfinished.
- The Salt Road: renew by March 12 if unfinished. One renewal left minus this one leaves zero, and the new due date is Friday, April 2.

**Conflicts**

- Pickup and return at Main fall a day apart. One visit on Thursday covers both if Harbor Lights is done by then.
- Weeknight Bread could come ready during the March 15 to 19 trip. The skill does not guess when. It asks the reader to share the pickup deadline once the notice arrives, and to check whether the library lets them suspend the hold.

**Finished**

- The Glass Orchard: "Loved the narrator, look for more from this author."
