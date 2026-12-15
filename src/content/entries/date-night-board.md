---
title: "Date Night Board"
tagline: "Restaurants to try, tables you have booked, and notes on the nights behind you."
category: "creative"
type: "space"
author: "Muse Skills editors"
source_url: "https://github.com/jongouveia/muse-skills/blob/main/src/content/entries/date-night-board.md"
source_verified: false
origin: "directory"
includes:
  - "Restaurants to try"
  - "Booked tables"
  - "Past nights log"
version: "1.0.0"
date_added: "2026-11-26"
safety_notes: "The Space never books, changes, or cancels a table, and never contacts a restaurant or shares your notes outside the Space."
install_prompt: |
  Build a Space named "Date Night Board". Its full spec is below. Build the sections, fields, and views the spec names. Ask me before you connect any app. Confirm when the Space is in my sidebar.

  --- SOURCE ---
  # Date Night Board
  ## Purpose
  Keep date night planned and remembered: a list of restaurants to try, the tables already booked, and a log of past nights with notes, so picking the next place takes a minute.
  ## Layout
  - Restaurants to try: each place holds its name, area, cuisine, price level, who suggested it, a reason or note, and a status (to try, booked, tried, skip).
  - Booked tables: each booking holds the restaurant, date, time, party size, how it was booked, a confirmation note, and a status (booked, done, cancelled).
  - Past nights log: each night holds the restaurant, the date, a rating from 1 to 5, what you had, notes, and a would-return flag.
  - Top rated view: past nights sorted by rating, with the would-return places first.
  - Add and edit forms for each of the three lists.
  ## Updates
  None. Manual edits only.
  ## Connections
  None.
  ## Rules
  - Never books, changes, or cancels a table.
  - Never contacts a restaurant or sends a message for the user.
  - Keeps ratings and notes inside the Space; nothing is posted or shared.
source: |
  # Date Night Board
  ## Purpose
  Keep date night planned and remembered: a list of restaurants to try, the tables already booked, and a log of past nights with notes, so picking the next place takes a minute.
  ## Layout
  - Restaurants to try: each place holds its name, area, cuisine, price level, who suggested it, a reason or note, and a status (to try, booked, tried, skip).
  - Booked tables: each booking holds the restaurant, date, time, party size, how it was booked, a confirmation note, and a status (booked, done, cancelled).
  - Past nights log: each night holds the restaurant, the date, a rating from 1 to 5, what you had, notes, and a would-return flag.
  - Top rated view: past nights sorted by rating, with the would-return places first.
  - Add and edit forms for each of the three lists.
  ## Updates
  None. Manual edits only.
  ## Connections
  None.
  ## Rules
  - Never books, changes, or cancels a table.
  - Never contacts a restaurant or sends a message for the user.
  - Keeps ratings and notes inside the Space; nothing is posted or shared.
---

This Space is a booking widget for date night in Muse: one board in your sidebar for the restaurants you want to try, the reservations you have already made, and the nights you have already had. The where-should-we-go question stops starting from zero, because the board holds the wish list, the plan, and the track record.

You add a restaurant whenever one comes up in conversation, with who suggested it and why. When a table gets booked, by phone, an app, or a walk-in plan, it moves to the booked list with the date, time, and confirmation note. After the night, it lands in the log with a rating and a few honest notes, and the top rated view keeps your best places one glance away. The Space stays current through your own edits and never books anything itself.

It pairs with the reservation-finder skill, which finds open tables for a place and time in chat, and the reservation-tracker skill, which keeps a plain list of bookings you already hold.

## What it includes

- Restaurants to try, with area, cuisine, price level, and who suggested each one
- Booked tables with date, time, party size, and confirmation notes
- Past nights log with ratings, dishes, notes, and a top rated view

## Example

The board holds six places to try and one booking for Saturday at 7:30. After the night out, the restaurant moves to the log with a rating of 5, a note about the short rib, and a would-return flag, and it tops the rated view the next time you plan a night.
