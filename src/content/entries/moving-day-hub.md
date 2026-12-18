---
title: "Moving Day Hub"
tagline: "Track your moving checklist by week, with mover quotes and a box list."
category: "home"
type: "space"
author: "Muse Skills editors"
source_url: "https://github.com/jongouveia/muse-skills/blob/main/src/content/entries/moving-day-hub.md"
source_verified: true
origin: "directory"
includes:
  - "Checklist by week"
  - "Mover quotes"
  - "Box list by room"
version: "1.0.0"
date_added: "2026-12-17"
safety_notes: "The Space never books a mover, sends an address to anyone, or shares move dates or addresses outside the Space."
install_prompt: |
  Build a Space named "Moving Day Hub". Its full spec is below. Build the sections, fields, and views the spec names. Ask me before you connect any app. Confirm when the Space is in my sidebar.

  --- SOURCE ---
  # Moving Day Hub
  ## Purpose
  Keep a move in one view: the checklist by week before moving day, the mover quotes side by side, and every packed box by room, so nothing is left to memory.
  ## Layout
  - Move header: move date, days remaining, old town and new town, and a notes field.
  - Checklist by week: groups for eight weeks out, four weeks out, two weeks out, one week out, moving day, and first week in, each task with a done flag and a notes field.
  - Quotes table: one row per mover with company, quote amount, quote date, what is included, and a status of waiting, quoted, booked, or passed.
  - Box list: one row per box with box number, room, contents summary, fragile flag, and packed flag, grouped by room.
  - Address changes: a list of places to update, each with a done flag and the date updated.
  - Counts row: tasks done out of total, boxes packed, and quotes still waiting.
  - Add and edit forms for tasks, quotes, boxes, and address changes.
  ## Updates
  None. Manual edits only.
  ## Connections
  None.
  ## Rules
  - Never books a mover or accepts a quote on the user's behalf.
  - Never sends an address, move date, or box contents to anyone.
  - Never deletes a task, quote, or box unless the user asks.
  - Keeps addresses and move details inside the Space; nothing is posted or shared.
source: |
  # Moving Day Hub
  ## Purpose
  Keep a move in one view: the checklist by week before moving day, the mover quotes side by side, and every packed box by room, so nothing is left to memory.
  ## Layout
  - Move header: move date, days remaining, old town and new town, and a notes field.
  - Checklist by week: groups for eight weeks out, four weeks out, two weeks out, one week out, moving day, and first week in, each task with a done flag and a notes field.
  - Quotes table: one row per mover with company, quote amount, quote date, what is included, and a status of waiting, quoted, booked, or passed.
  - Box list: one row per box with box number, room, contents summary, fragile flag, and packed flag, grouped by room.
  - Address changes: a list of places to update, each with a done flag and the date updated.
  - Counts row: tasks done out of total, boxes packed, and quotes still waiting.
  - Add and edit forms for tasks, quotes, boxes, and address changes.
  ## Updates
  None. Manual edits only.
  ## Connections
  None.
  ## Rules
  - Never books a mover or accepts a quote on the user's behalf.
  - Never sends an address, move date, or box contents to anyone.
  - Never deletes a task, quote, or box unless the user asks.
  - Keeps addresses and move details inside the Space; nothing is posted or shared.
---

This Space keeps your moving checklist, mover quotes, and box list in one board in Muse: what is due each week before the move, what each company quoted, and what went into every box. Instead of a notes app, a spreadsheet, and marker scribbles on cardboard, the whole move reads in one look.

You set the move date and work the checklist in weekly groups, from eight weeks out through the first week in the new place. Quotes sit side by side with amounts, dates, and what each price includes, so the cheapest number is not hiding a missing service. As you pack, each box gets a number, a room, and a contents summary, with fragile boxes flagged, and an address change list tracks every place still to update. The Space stays current through your own edits and books nothing itself.

It pairs with the moving-checklist skill, which builds a week by week task list for a move date in chat, and the moving-cost-estimator skill, which estimates what a move should cost before quotes arrive.

## What it includes

- Checklist grouped by week, from eight weeks out to the first week in
- Mover quotes side by side, with amounts, dates, and what is included
- Box list by room with fragile flags, plus an address change list

## Example

Three weeks before the move, the four weeks out group is done and the two weeks out group shows utilities to transfer and a donation pickup to book. Two quotes sit in the table, one lower but missing packing, and fourteen boxes are packed and listed by room, with box 9 marked fragile for the kitchen glassware.
