---
title: "Car Care Log"
tagline: "Each car on one board: service history, mileage, costs, and what is due next."
category: "home"
type: "space"
author: "Muse Skills editors"
source_url: "https://github.com/jongouveia/muse-skills/blob/main/src/content/entries/car-care-log.md"
source_verified: true
origin: "directory"
includes:
  - "A card for each car"
  - "Service history and costs"
  - "Due next across every car"
version: "1.0.0"
date_added: "2026-12-18"
safety_notes: "The Space gives no repair advice and no diagnosis, books no appointment, and shares no car, mileage, or cost detail outside the Space."
install_prompt: |
  Build a Space named "Car Care Log". Its full spec is below. Build the sections, fields, and views the spec names. Ask me before you connect any app. Confirm when the Space is in my sidebar.

  --- SOURCE ---
  # Car Care Log
  ## Purpose
  Keep every car the household owns on one board: what was done, when, at what mileage and cost, and what service is due next, so no oil change, rotation, or inspection lapses.
  ## Layout
  - Car cards: one card per car with nickname, year, make, model, current mileage, and the next item due on that car.
  - Due next view: upcoming service across every car in one list, sorted by due date or due mileage, with items due within thirty days or 500 miles flagged.
  - Each due item holds: car, service name, due date, due mileage, and a notes field.
  - Service history: one row per visit with car, date, mileage, shop, work done, and cost, newest first, with a filter by car.
  - Cost view: total spent per car this year and all time, from the history rows.
  - Mileage readings: dated readings per car, with the latest reading shown on the car card.
  - Counts row: cars on the board, items due soon, and total spent this year.
  - Add and edit forms for cars, due items, and service visits. Marking a due item done adds it to the history.
  ## Updates
  None. Manual edits only.
  ## Connections
  None.
  ## Rules
  - Never gives repair advice, diagnoses a problem, or judges whether a car is safe to drive.
  - Never books a service appointment or contacts a shop.
  - Quotes dates, mileage, and costs as entered; never guesses a figure.
  - Keeps car and cost detail inside the Space; nothing is posted or shared.
source: |
  # Car Care Log
  ## Purpose
  Keep every car the household owns on one board: what was done, when, at what mileage and cost, and what service is due next, so no oil change, rotation, or inspection lapses.
  ## Layout
  - Car cards: one card per car with nickname, year, make, model, current mileage, and the next item due on that car.
  - Due next view: upcoming service across every car in one list, sorted by due date or due mileage, with items due within thirty days or 500 miles flagged.
  - Each due item holds: car, service name, due date, due mileage, and a notes field.
  - Service history: one row per visit with car, date, mileage, shop, work done, and cost, newest first, with a filter by car.
  - Cost view: total spent per car this year and all time, from the history rows.
  - Mileage readings: dated readings per car, with the latest reading shown on the car card.
  - Counts row: cars on the board, items due soon, and total spent this year.
  - Add and edit forms for cars, due items, and service visits. Marking a due item done adds it to the history.
  ## Updates
  None. Manual edits only.
  ## Connections
  None.
  ## Rules
  - Never gives repair advice, diagnoses a problem, or judges whether a car is safe to drive.
  - Never books a service appointment or contacts a shop.
  - Quotes dates, mileage, and costs as entered; never guesses a figure.
  - Keeps car and cost detail inside the Space; nothing is posted or shared.
---

This Space is a car maintenance board in Muse: one card for each car you own, its full service history, and a single due next list across the whole driveway. The glovebox receipts and the sticker in the windshield corner stop being the record, because the board holds every visit, mileage reading, and cost in one look.

You add each car once, then log service as it happens: oil changes, tire rotations, inspections, brakes, and repairs, each with the date, mileage, shop, and cost. Upcoming service sits in the due next view sorted by date or mileage, with anything due within thirty days or 500 miles flagged, and marking it done moves it into the history. The cost view totals what each car has cost this year and all time, so the expensive car is obvious.

It pairs with the car-maintenance-log skill, which logs a service visit or totals a year of costs in chat, so a visit you report there can land on this board.

## What it includes

- A card for each car with current mileage and its next item due
- Due next view across every car, sorted by date or mileage, with soon items flagged
- Service history and cost totals per car, this year and all time

## Example

Two cars sit on the board. The wagon shows 84,200 miles with an oil change due in 300 miles, flagged at the top of the due next list, and the sedan has an inspection due next month. The history shows six visits this year, and the cost view puts the wagon at $1,140 against the sedan at $390.
