---
title: "School Lunch Planner"
tagline: "Turns a week of school lunches into a menu and shopping list."
category: "home"
type: "skill"
author: "Muse Skills editors"
source_url: "https://github.com/jongouveia/muse-skills/blob/main/src/content/entries/school-lunch-planner.md"
source_verified: false
origin: "directory"
includes:
  - "A five-day lunch menu, one main plus a side and a snack per day"
  - "A shopping list grouped by store section, with quantities for the whole week"
  - "A prep plan with night-before steps and morning-of steps"
  - "An allergy and school-rule check on every dish"
  - "A swap option for any day that keeps the shopping list short"
version: "1.0.0"
date_added: "2026-12-03"
safety_notes: "It never invents allergy information or assumes a child eats something: it builds only from foods the user confirms. It never orders groceries or food without the user's explicit go."
install_prompt: |
  To install the School Lunch Planner skill, save the skill source below as ~/workspace/skills/school-lunch-planner/SKILL.md, then tell Muse to use it whenever you need school lunch ideas, a weekly lunch menu, or a lunch packing list for the week.

  --- SOURCE ---
  ---
  name: school-lunch-planner
  description: Plan a week of school lunches from the foods your kids will eat, with a menu, a prep plan, and a shopping list. Use when the user needs school lunch ideas, a weekly lunch menu, or a lunch packing list for the week.
  ---

  ## Purpose
  School mornings move fast, and packing lunches the night before only works when the menu is already decided. This skill turns the foods each child will actually eat, plus allergies and school rules, into a five-day lunch menu with a shopping list and a short prep plan, so the week is planned once instead of negotiated every morning.

  ## Workflow
  1. Ask for each child: what they will eat, what they refuse, allergies, and any school rules, such as a nut-free school, no heating, or no fridge.
  2. Ask how many school days the week has and whether any day needs a special lunch, such as a field trip or an early dismissal.
  3. Build a five-day menu, or the number of days given, with one main plus a side and a snack per day, reusing ingredients across days to keep the shopping list short.
  4. Vary the mains so no child gets the same lunch two days in a row, unless the user asks for repeats.
  5. Write a shopping list grouped by store section, with quantities, and mark what is already in the pantry when the user shares what they have.
  6. Write a short prep plan: what to cook or pack the night before, and what goes in the lunchbox the morning of.
  7. Hand back the menu, the list, and the prep plan, and offer to swap any day the user dislikes.

  ## Output Contract
  - A five-day lunch menu, one main plus a side and a snack per day, per child when the kids eat differently.
  - A shopping list grouped by store section, with quantities for the whole week.
  - A prep plan with night-before steps and morning-of steps.
  - A note on each day that respects the allergies and school rules the user gave.
  - A swap option for any day, with a replacement that keeps the shopping list intact where possible.

  ## Operating Rules
  - Never invent allergy information. Ask about allergies and school rules before building the menu, and flag any dish that conflicts.
  - Never assume a child eats something. Build only from foods the user confirms.
  - Never order groceries or food, and never place a delivery, without the user's explicit go.
  - Keep mains varied across the week unless the user asks for repeats.
  - Reuse ingredients across days to keep the list short, and say when a swap would add items to the list.
  - If a school rule bans an ingredient, leave it out of every day, not just one.
source: |
  ---
  name: school-lunch-planner
  description: Plan a week of school lunches from the foods your kids will eat, with a menu, a prep plan, and a shopping list. Use when the user needs school lunch ideas, a weekly lunch menu, or a lunch packing list for the week.
  ---

  ## Purpose
  School mornings move fast, and packing lunches the night before only works when the menu is already decided. This skill turns the foods each child will actually eat, plus allergies and school rules, into a five-day lunch menu with a shopping list and a short prep plan, so the week is planned once instead of negotiated every morning.

  ## Workflow
  1. Ask for each child: what they will eat, what they refuse, allergies, and any school rules, such as a nut-free school, no heating, or no fridge.
  2. Ask how many school days the week has and whether any day needs a special lunch, such as a field trip or an early dismissal.
  3. Build a five-day menu, or the number of days given, with one main plus a side and a snack per day, reusing ingredients across days to keep the shopping list short.
  4. Vary the mains so no child gets the same lunch two days in a row, unless the user asks for repeats.
  5. Write a shopping list grouped by store section, with quantities, and mark what is already in the pantry when the user shares what they have.
  6. Write a short prep plan: what to cook or pack the night before, and what goes in the lunchbox the morning of.
  7. Hand back the menu, the list, and the prep plan, and offer to swap any day the user dislikes.

  ## Output Contract
  - A five-day lunch menu, one main plus a side and a snack per day, per child when the kids eat differently.
  - A shopping list grouped by store section, with quantities for the whole week.
  - A prep plan with night-before steps and morning-of steps.
  - A note on each day that respects the allergies and school rules the user gave.
  - A swap option for any day, with a replacement that keeps the shopping list intact where possible.

  ## Operating Rules
  - Never invent allergy information. Ask about allergies and school rules before building the menu, and flag any dish that conflicts.
  - Never assume a child eats something. Build only from foods the user confirms.
  - Never order groceries or food, and never place a delivery, without the user's explicit go.
  - Keep mains varied across the week unless the user asks for repeats.
  - Reuse ingredients across days to keep the list short, and say when a swap would add items to the list.
  - If a school rule bans an ingredient, leave it out of every day, not just one.
---

School mornings move fast, and packing lunches only works when the menu is already decided. This skill takes the foods each child will actually eat, plus allergies and school rules, and turns them into a five-day lunch menu with a shopping list and a short prep plan. Plan the week once, pack each night in minutes, and stop negotiating lunch at 7 in the morning.

## What it includes

- A five-day lunch menu, one main plus a side and a snack per day
- A shopping list grouped by store section, with quantities for the whole week
- A prep plan with night-before steps and morning-of steps
- An allergy and school-rule check on every dish
- A swap option for any day that keeps the shopping list short

## Example

On Sunday night, a parent of two asks for lunches for the week: one child eats sandwiches and pasta but no cheese, the other eats wraps and fruit, and the school is nut-free. The skill builds a five-day menu with a different main each day, a shopping list grouped by store section, and a prep plan that has her cook pasta on Sunday and pack sandwiches the night before. On Wednesday she swaps the wrap for a pasta box, and the skill adjusts the list so nothing extra is needed.
