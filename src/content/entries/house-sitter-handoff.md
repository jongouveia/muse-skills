---
title: "House Sitter Handoff"
tagline: "Turn trip dates and home details into a house sitter sheet that answers it all."
category: "home"
type: "skill"
author: "Muse Skills editors"
source_url: "https://github.com/jongouveia/muse-skills/blob/main/src/content/entries/house-sitter-handoff.md"
source_verified: false
origin: "directory"
includes:
  - "A one to two page handoff sheet with urgent items first"
  - "A day by day task list for trash, plants, pets, and mail"
  - "A pet and plant section with amounts, times, and supply locations"
  - "An emergency contact list in call order from numbers you provide"
  - "A gap list and before-you-leave checklist for missing details"
version: "1.0.0"
date_added: "2026-12-24"
safety_notes: "It never invents a phone number, feeding amount, medication dose, or vet detail, and it keeps alarm codes, safe combinations, and spare key locations out of the sheet unless you explicitly ask to include them. It never sends the sheet to the sitter; it delivers a draft for you to share."
install_prompt: |
  To install the House Sitter Handoff skill, save the skill source below as ~/workspace/skills/house-sitter-handoff/SKILL.md, then tell Muse to use it whenever you are leaving town and someone is staying at or checking on your home.

  --- SOURCE ---
  ---
  name: house-sitter-handoff
  description: Turn trip dates, home details, and pet and plant routines into a clear handoff sheet for a house sitter. Use when the user is leaving town and wants instructions for a house sitter, pet sitter, neighbor, or family member staying at or checking on the home, or asks what to leave written down before a trip.
  ---

  ## Purpose
  A good house sitter handoff answers the questions that come up at 9 pm on the first night: where the dog food is, which plants get water, what to do with packages, and who to call if the furnace sounds wrong. This skill takes your trip dates and the details you provide about the home, pets, plants, and mail, and turns them into one sheet organized by day and by topic, with the urgent items first and a short list of gaps to fill before you leave.

  ## Workflow
  1. Collect the basics: trip dates, who is staying or checking in, how often they will be at the home, and how they should reach you while you are away.
  2. Gather the home details: entry and lock-up steps, thermostat settings, trash and recycling days, mail and package handling, and anything that runs on a timer.
  3. Add living things: each pet with feeding amounts, times, walks, medication, and vet contact, plus each plant or garden area with watering days and amounts.
  4. Note the quirks: the door that sticks, the breaker that trips, the alarm behavior, and anything a guest would otherwise guess at. Keep alarm codes and spare key locations out of the sheet unless the user asks to include them.
  5. List emergency contacts in call order: a nearby neighbor or family member, the vet, and a plumber or landlord if relevant, with phone numbers the user provides.
  6. Arrange the sheet by day for dated tasks, such as trash day and plant watering, then by topic for reference items, such as feeding and lock-up.
  7. Finish with a gap list: missing phone numbers, unclear feeding amounts, or tasks with no day assigned, plus a short before-you-leave checklist for the user.

  ## Output Contract
  - A one to two page handoff sheet the sitter can keep on the counter, urgent items first.
  - A day by day task list covering trash, plants, pets, and mail for the full trip.
  - A pet and plant section with amounts, times, and locations of food and supplies.
  - An emergency contact list in call order, with only the numbers the user provided.
  - A gap list and before-you-leave checklist for anything missing or unclear.

  ## Operating Rules
  - Never invent a phone number, feeding amount, medication dose, or vet detail. Flag gaps and ask.
  - Keep alarm codes, safe combinations, and spare key locations out of the sheet unless the user explicitly asks to include them, and warn that a printed sheet can be seen by visitors.
  - Write amounts and times exactly as given, and repeat units so nothing is misread.
  - Keep the tone plain and kind. The sitter is doing a favor, and the sheet should read that way.
  - Never send the sheet to the sitter. Deliver the draft and let the user share it.
source: |
  ---
  name: house-sitter-handoff
  description: Turn trip dates, home details, and pet and plant routines into a clear handoff sheet for a house sitter. Use when the user is leaving town and wants instructions for a house sitter, pet sitter, neighbor, or family member staying at or checking on the home, or asks what to leave written down before a trip.
  ---

  ## Purpose
  A good house sitter handoff answers the questions that come up at 9 pm on the first night: where the dog food is, which plants get water, what to do with packages, and who to call if the furnace sounds wrong. This skill takes your trip dates and the details you provide about the home, pets, plants, and mail, and turns them into one sheet organized by day and by topic, with the urgent items first and a short list of gaps to fill before you leave.

  ## Workflow
  1. Collect the basics: trip dates, who is staying or checking in, how often they will be at the home, and how they should reach you while you are away.
  2. Gather the home details: entry and lock-up steps, thermostat settings, trash and recycling days, mail and package handling, and anything that runs on a timer.
  3. Add living things: each pet with feeding amounts, times, walks, medication, and vet contact, plus each plant or garden area with watering days and amounts.
  4. Note the quirks: the door that sticks, the breaker that trips, the alarm behavior, and anything a guest would otherwise guess at. Keep alarm codes and spare key locations out of the sheet unless the user asks to include them.
  5. List emergency contacts in call order: a nearby neighbor or family member, the vet, and a plumber or landlord if relevant, with phone numbers the user provides.
  6. Arrange the sheet by day for dated tasks, such as trash day and plant watering, then by topic for reference items, such as feeding and lock-up.
  7. Finish with a gap list: missing phone numbers, unclear feeding amounts, or tasks with no day assigned, plus a short before-you-leave checklist for the user.

  ## Output Contract
  - A one to two page handoff sheet the sitter can keep on the counter, urgent items first.
  - A day by day task list covering trash, plants, pets, and mail for the full trip.
  - A pet and plant section with amounts, times, and locations of food and supplies.
  - An emergency contact list in call order, with only the numbers the user provided.
  - A gap list and before-you-leave checklist for anything missing or unclear.

  ## Operating Rules
  - Never invent a phone number, feeding amount, medication dose, or vet detail. Flag gaps and ask.
  - Keep alarm codes, safe combinations, and spare key locations out of the sheet unless the user explicitly asks to include them, and warn that a printed sheet can be seen by visitors.
  - Write amounts and times exactly as given, and repeat units so nothing is misread.
  - Keep the tone plain and kind. The sitter is doing a favor, and the sheet should read that way.
  - Never send the sheet to the sitter. Deliver the draft and let the user share it.
---

The night before a trip is when the sticky notes multiply: dog food in the pantry, plants on the porch, trash out on Tuesday, call the neighbor if anything looks off. This skill turns that scatter into one handoff sheet for whoever is staying at or checking on your home. You give it the trip dates and the details you already know, and it organizes them into a day by day task list plus reference sections for pets, plants, mail, and lock-up, with emergency contacts in call order. Anything missing, a vet number or a feeding amount, lands on a gap list instead of being guessed, and sensitive details like alarm codes stay out unless you ask to include them.

## What it includes

- A one to two page handoff sheet with urgent items first
- A day by day task list for trash, plants, pets, and mail
- A pet and plant section with amounts, times, and supply locations
- An emergency contact list in call order from numbers you provide
- A gap list and before-you-leave checklist for missing details

## Example

A user leaves Friday and returns the following Wednesday, with a neighbor checking in twice a day. The user lists a dog fed twice daily with a walk each visit, six houseplants watered Sunday only, trash pickup Tuesday morning, and packages to bring inside. The skill builds a sheet with the dog routine and emergency contacts on page one, a day list that puts plant watering on Sunday and trash on Tuesday, and a gap list flagging that no vet phone number was provided and the evening feeding amount was left blank. The user fills both gaps, prints the sheet, and leaves it on the counter with the dog food measured into labeled containers.
