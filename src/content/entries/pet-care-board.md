---
title: "Pet Care Board"
tagline: "Each pet on one board: feeding, meds, vet visits, weight, and what is due."
category: "home"
type: "space"
author: "Muse Skills editors"
source_url: "https://github.com/jongouveia/muse-skills/blob/main/src/content/entries/pet-care-board.md"
source_verified: true
origin: "directory"
includes:
  - "A card for each pet"
  - "Feeding and meds routine"
  - "Due next and vet visits"
version: "1.0.0"
date_added: "2026-12-18"
safety_notes: "The Space gives no medical advice, diagnoses nothing, changes no dose, books no vet visit, and shares no pet detail outside the Space."
install_prompt: |
  Build a Space named "Pet Care Board". Its full spec is below. Build the sections, fields, and views the spec names. Ask me before you connect any app. Confirm when the Space is in my sidebar.

  --- SOURCE ---
  # Pet Care Board
  ## Purpose
  Keep every pet in the household on one board: feeding, medicines, vet visits, weight, and what is due next, so a sitter or a family member can run the routine from one look.
  ## Layout
  - Pet cards: one card per pet with name, species, breed, age, latest weight, vet name and phone, and the next item due for that pet.
  - Daily routine view: feeding times and amounts and medicine doses for each pet, in time order through the day.
  - Due next view: shots, doses, refills, and vet visits across every pet in one list, sorted by date, with items due within fourteen days flagged.
  - Each due item holds: pet, item name, due date, and a notes field.
  - Vet visit history: one row per visit with pet, date, reason, what the vet said to watch, and cost, newest first, with a filter by pet.
  - Weight history: readings per pet with the latest weight and the change since the last reading.
  - Counts row: pets on the board, items due soon, and vet visits this year.
  - Add and edit forms for pets, routine items, due items, visits, and weight readings. Marking a due item done clears it from the due list.
  ## Updates
  None. Manual edits only.
  ## Connections
  None.
  ## Rules
  - Never gives medical advice, diagnoses a pet, or changes a dose or prescription.
  - Never books a vet visit or contacts a vet, pharmacy, or sitter.
  - Quotes dates, doses, and weights as entered; never guesses a figure.
  - Keeps pet and vet detail inside the Space; nothing is posted or shared.
source: |
  # Pet Care Board
  ## Purpose
  Keep every pet in the household on one board: feeding, medicines, vet visits, weight, and what is due next, so a sitter or a family member can run the routine from one look.
  ## Layout
  - Pet cards: one card per pet with name, species, breed, age, latest weight, vet name and phone, and the next item due for that pet.
  - Daily routine view: feeding times and amounts and medicine doses for each pet, in time order through the day.
  - Due next view: shots, doses, refills, and vet visits across every pet in one list, sorted by date, with items due within fourteen days flagged.
  - Each due item holds: pet, item name, due date, and a notes field.
  - Vet visit history: one row per visit with pet, date, reason, what the vet said to watch, and cost, newest first, with a filter by pet.
  - Weight history: readings per pet with the latest weight and the change since the last reading.
  - Counts row: pets on the board, items due soon, and vet visits this year.
  - Add and edit forms for pets, routine items, due items, visits, and weight readings. Marking a due item done clears it from the due list.
  ## Updates
  None. Manual edits only.
  ## Connections
  None.
  ## Rules
  - Never gives medical advice, diagnoses a pet, or changes a dose or prescription.
  - Never books a vet visit or contacts a vet, pharmacy, or sitter.
  - Quotes dates, doses, and weights as entered; never guesses a figure.
  - Keeps pet and vet detail inside the Space; nothing is posted or shared.
---

This Space is a pet care board in Muse: one card for each pet, the daily feeding and medicine routine, and a single due next list for shots, refills, and vet visits. The note on the fridge and the dates in your head stop being the record, because the board shows the whole household of animals in one look, which is what a sitter needs.

You add each pet once with its vet, latest weight, and routine: what it eats, how much, and when, plus any medicine and dose times. Upcoming care sits in the due next view sorted by date, with anything due within fourteen days flagged, and marking it done clears it. Vet visits land in the history with the reason and what to watch, and the weight history shows the latest reading against the one before it.

It pairs with the pet-care-log skill, which logs a vet visit, a dose, or a weight in chat, so a visit you report there can land on this board.

## What it includes

- A card for each pet with vet contact, latest weight, and its next item due
- Daily routine view with feeding times and medicine doses in time order
- Due next view across every pet, plus vet visit and weight history

## Example

A dog and a cat sit on the board. The routine shows the dog fed at 7 in the morning and 5 in the evening with a chew on the first of the month, and the cat on a half pill at night. The due next list flags the dog rabies shot in nine days and a refill for the cat, and the weight history shows the dog down half a pound since October.
