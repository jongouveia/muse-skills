---
title: "Meal and Macro Planner"
tagline: "Plan a week of meals with estimated calories and macros for each day."
category: "home"
type: "space"
author: "Muse Skills editors"
source_url: "https://github.com/jongouveia/muse-skills/blob/main/src/content/entries/meal-and-macro-planner.md"
source_verified: true
origin: "directory"
includes:
  - "Week of meals"
  - "Daily macro totals"
  - "Grocery list"
version: "1.0.0"
date_added: "2026-12-16"
safety_notes: "The Space gives rough nutrition estimates for planning only, orders no groceries, and shares no meal or health detail outside the Space."
install_prompt: |
  Build a Space named "Meal and Macro Planner". Its full spec is below. Build the sections, fields, and views the spec names. Ask me before you connect any app. Confirm when the Space is in my sidebar.

  --- SOURCE ---
  # Meal and Macro Planner
  ## Purpose
  Plan a week of meals in one view, with estimated calories and macros per meal and per day, so the week adds up before any cooking starts.
  ## Layout
  - Week view: seven day columns, each holding breakfast, lunch, dinner, and snacks.
  - Each meal holds: name, day, meal slot, servings, estimated calories, protein, carbs, and fat in grams, and a notes field.
  - Daily totals: under each day, the summed calories, protein, carbs, and fat for that day.
  - Targets row: optional daily targets for calories and protein, with each day shown against them.
  - Grocery list: ingredients pulled from the planned meals, grouped by store section, with a bought flag on each item.
  - Add and edit forms for meals and grocery items.
  - Week summary: average daily calories and protein across the planned days.
  ## Updates
  None. Manual edits only.
  ## Connections
  None.
  ## Rules
  - Labels every calorie and macro number as an estimate, never as a measured fact.
  - Never orders groceries or contacts a store.
  - Never gives medical or diet advice; it only adds up the numbers entered.
  - Keeps meals and targets inside the Space; nothing is posted or shared.
source: |
  # Meal and Macro Planner
  ## Purpose
  Plan a week of meals in one view, with estimated calories and macros per meal and per day, so the week adds up before any cooking starts.
  ## Layout
  - Week view: seven day columns, each holding breakfast, lunch, dinner, and snacks.
  - Each meal holds: name, day, meal slot, servings, estimated calories, protein, carbs, and fat in grams, and a notes field.
  - Daily totals: under each day, the summed calories, protein, carbs, and fat for that day.
  - Targets row: optional daily targets for calories and protein, with each day shown against them.
  - Grocery list: ingredients pulled from the planned meals, grouped by store section, with a bought flag on each item.
  - Add and edit forms for meals and grocery items.
  - Week summary: average daily calories and protein across the planned days.
  ## Updates
  None. Manual edits only.
  ## Connections
  None.
  ## Rules
  - Labels every calorie and macro number as an estimate, never as a measured fact.
  - Never orders groceries or contacts a store.
  - Never gives medical or diet advice; it only adds up the numbers entered.
  - Keeps meals and targets inside the Space; nothing is posted or shared.
---

This Space turns Muse into a meal estimator and planner in one board: a week of meals in your sidebar, each with estimated calories, protein, carbs, and fat, and a daily total under every day. Instead of planning dinners in one note and counting macros in another, the whole week and its numbers sit in one look.

You fill in breakfast, lunch, dinner, and snacks for each day, with servings and rough nutrition numbers per meal. The daily totals update as you edit, and optional calorie and protein targets show which days run light or heavy before the week starts. Ingredients from the planned meals collect into a grocery list grouped by store section, so the shop follows the plan. The Space stays current through your own edits and orders nothing itself.

It pairs with the meal-macro-estimator skill, which estimates calories and macros for a single meal described in chat, so a number worked out there can drop straight into the week.

## What it includes

- Week view with seven days, each split into breakfast, lunch, dinner, and snacks
- Estimated calories, protein, carbs, and fat per meal, summed into daily totals
- Optional daily targets, plus a grocery list grouped by store section

## Example

Sunday night, the week ahead holds chicken stir fry on Monday, salmon on Wednesday, and a pasta night on Friday, each with estimated macros filled in. Tuesday shows low on protein against the target, a Greek yogurt snack fills the gap, and the grocery list already holds everything the seven days need.
