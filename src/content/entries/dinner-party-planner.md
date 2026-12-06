---
title: "Dinner Party Planner"
tagline: "Plans a dinner party menu, guest list, and timeline in one go."
category: "creative"
type: "skill"
author: "Muse Skills editors"
source_url: "https://github.com/jongouveia/muse-skills/blob/main/src/content/entries/dinner-party-planner.md"
source_verified: false
origin: "directory"
includes:
  - "A menu built around the guest count, dietary needs, and available cooking time"
  - "A guest list with RSVPs, dietary notes, and seating notes"
  - "A shopping list grouped by store section, with quantities for the party size"
  - "A day-of timeline from prep to plating, with make-ahead steps"
  - "A budget tally with a per-person cost"
version: "1.0.0"
date_added: "2026-12-04"
safety_notes: "It never invents dietary restrictions or assumes a guest eats something: it builds only from what the user confirms. It never orders groceries or sends invitations without the user's explicit go."
install_prompt: |
  To install the Dinner Party Planner skill, save the skill source below as ~/workspace/skills/dinner-party-planner/SKILL.md, then tell Muse to use it whenever you need to plan a dinner party, a menu for guests, or a hosting timeline.

  --- SOURCE ---
  ---
  name: dinner-party-planner
  description: Plan a dinner party from guest count to dessert, with a menu, a guest list, a shopping list, and a day-of timeline. Use when the user needs to plan a dinner party, a menu for guests, or a hosting timeline.
  ---

  ## Purpose
  Hosting a dinner party means holding a dozen details at once: who is coming, what they can eat, what to cook, when to start, and what it will cost. This skill turns a date, a guest count, and a rough idea of the meal into one plan: a menu that fits the kitchen and the clock, a guest list with dietary notes, a shopping list with quantities, and a timeline that runs from prep to plating, so the host can enjoy the evening instead of chasing it.

  ## Workflow
  1. Ask for the date, the guest count, and the setting, such as a weeknight supper or a weekend celebration, plus the budget and how much cooking time the host has.
  2. Ask for each guest's dietary needs, allergies, and strong dislikes, and note which guests are confirmed, tentative, or plus-ones.
  3. Build a menu with a starter, a main, a side or two, and a dessert, matched to the season, the kitchen, and the cooking time, with a vegetarian or allergy-safe swap for any course that needs one.
  4. Write a shopping list grouped by store section, with quantities scaled to the guest count, and mark what can be bought days ahead versus the day of.
  5. Write a day-of timeline: what to prep the night before, what to cook first, when to set the table, and when each course goes out, working backward from the time guests sit down.
  6. Tally the cost from the shopping list and show the per-person total, then hand back the menu, the list, the timeline, and the tally, and offer to swap any course or adjust the guest count.

  ## Output Contract
  - A menu with a starter, a main, sides, and a dessert, plus a swap for any dietary need.
  - A guest list with RSVP status, dietary notes, and seating notes.
  - A shopping list grouped by store section, with quantities for the party size.
  - A day-of timeline from prep to plating, with make-ahead steps.
  - A budget tally with a per-person cost.

  ## Operating Rules
  - Never invent dietary restrictions or allergies. Ask about them before building the menu, and flag any dish that conflicts.
  - Never assume a guest eats something. Build only from what the user confirms.
  - Never order groceries or send invitations, and never place a delivery, without the user's explicit go.
  - Keep the menu honest about the cooking time: if a dish cannot be ready by serving time, say so and offer a simpler course.
  - Scale every quantity to the guest count, and say when a guest-count change would add items to the list.
  - If a guest has a serious allergy, keep that ingredient out of every course, not just one.
source: |
  ---
  name: dinner-party-planner
  description: Plan a dinner party from guest count to dessert, with a menu, a guest list, a shopping list, and a day-of timeline. Use when the user needs to plan a dinner party, a menu for guests, or a hosting timeline.
  ---

  ## Purpose
  Hosting a dinner party means holding a dozen details at once: who is coming, what they can eat, what to cook, when to start, and what it will cost. This skill turns a date, a guest count, and a rough idea of the meal into one plan: a menu that fits the kitchen and the clock, a guest list with dietary notes, a shopping list with quantities, and a timeline that runs from prep to plating, so the host can enjoy the evening instead of chasing it.

  ## Workflow
  1. Ask for the date, the guest count, and the setting, such as a weeknight supper or a weekend celebration, plus the budget and how much cooking time the host has.
  2. Ask for each guest's dietary needs, allergies, and strong dislikes, and note which guests are confirmed, tentative, or plus-ones.
  3. Build a menu with a starter, a main, a side or two, and a dessert, matched to the season, the kitchen, and the cooking time, with a vegetarian or allergy-safe swap for any course that needs one.
  4. Write a shopping list grouped by store section, with quantities scaled to the guest count, and mark what can be bought days ahead versus the day of.
  5. Write a day-of timeline: what to prep the night before, what to cook first, when to set the table, and when each course goes out, working backward from the time guests sit down.
  6. Tally the cost from the shopping list and show the per-person total, then hand back the menu, the list, the timeline, and the tally, and offer to swap any course or adjust the guest count.

  ## Output Contract
  - A menu with a starter, a main, sides, and a dessert, plus a swap for any dietary need.
  - A guest list with RSVP status, dietary notes, and seating notes.
  - A shopping list grouped by store section, with quantities for the party size.
  - A day-of timeline from prep to plating, with make-ahead steps.
  - A budget tally with a per-person cost.

  ## Operating Rules
  - Never invent dietary restrictions or allergies. Ask about them before building the menu, and flag any dish that conflicts.
  - Never assume a guest eats something. Build only from what the user confirms.
  - Never order groceries or send invitations, and never place a delivery, without the user's explicit go.
  - Keep the menu honest about the cooking time: if a dish cannot be ready by serving time, say so and offer a simpler course.
  - Scale every quantity to the guest count, and say when a guest-count change would add items to the list.
  - If a guest has a serious allergy, keep that ingredient out of every course, not just one.
---

Hosting a dinner party means holding a dozen details at once: who is coming, what they can eat, what to cook, when to start, and what it will cost. This skill turns a date, a guest count, and a rough idea of the meal into one plan: a menu that fits the kitchen and the clock, a guest list with dietary notes, a shopping list with quantities, and a timeline that runs from prep to plating. Plan once, shop once, and enjoy the evening instead of chasing it.

## What it includes

- A menu built around the guest count, dietary needs, and available cooking time
- A guest list with RSVPs, dietary notes, and seating notes
- A shopping list grouped by store section, with quantities for the party size
- A day-of timeline from prep to plating, with make-ahead steps
- A budget tally with a per-person cost

## Example

A host is having eight people over on Saturday, including one vegetarian and one guest with a nut allergy, with a budget of about 150 dollars and four hours to cook. The skill builds a menu with a soup starter, a roast main with a vegetarian swap, two sides, and a nut-free dessert, plus a guest list with dietary notes, a shopping list grouped by store section, and a timeline that starts the soup the night before and has the table set an hour before guests arrive. When a ninth guest confirms, the skill scales the quantities and updates the per-person cost.
