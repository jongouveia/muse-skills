---
title: "Freezer Inventory Tracker"
tagline: "Logs what is in your freezer and flags what to use before quality fades."
category: "home"
type: "skill"
author: "Muse Skills editors"
source_url: "https://github.com/jongouveia/muse-skills/blob/main/src/content/entries/freezer-inventory-tracker.md"
source_verified: false
origin: "directory"
includes:
  - "A freezer log with item, quantity, date frozen, and where it sits"
  - "A use-first list sorted by date frozen, oldest items at the top"
  - "A quality flag for items frozen longer than the window you set"
  - "A meal idea list built from the items that need using soonest"
  - "A shopping check that warns before you buy a duplicate of a frozen staple"
version: "1.0.0"
date_added: "2026-12-10"
safety_notes: "It never invents freezer contents or dates: it works only from what the user logs. It never declares old frozen food safe to eat, and it never orders groceries or changes a shopping list without the user's explicit go."
install_prompt: |
  To install the Freezer Inventory Tracker skill, save the skill source below as ~/workspace/skills/freezer-inventory-tracker/SKILL.md, then tell Muse to use it whenever you want to log frozen food, check what is in the freezer, or plan meals from what needs using first.

  --- SOURCE ---
  ---
  name: freezer-inventory-tracker
  description: Track what is in a home freezer, flag items to use first, and plan meals around the oldest stock. Use when the user wants to log frozen food, check what is in the freezer, avoid freezer burn waste, or plan meals from frozen ingredients.
  ---

  ## Purpose
  Most freezers become a cold archive: a bag of peas from spring, mystery leftovers with no label, and three packs of chicken bought because nobody remembered the first two. This skill keeps a simple running log of what went in, when it went in, and how much is left, then turns that log into a use-first list and meal ideas, so food gets eaten while it still tastes good instead of being thrown out months later.

  ## Workflow
  1. Ask what is going in or coming out: the item, the quantity or weight, the date frozen, and where it sits if the user knows, such as a top shelf, a door bin, or a chest freezer basket. Accept a photo of a label, a receipt line, or typed notes.
  2. Log each item with its date frozen and quantity, and merge duplicates into one line with the oldest date kept visible, so two packs of ground beef show as one stock count with the older pack flagged first.
  3. Sort the log oldest first and flag anything past the quality window the user sets for that food type, noting that frozen food stays safe far longer than it stays tasty.
  4. Build a use-first list for the week: the five oldest items, with a simple meal idea for each that uses pantry or fridge staples the user already has.
  5. Before a grocery run, check the shopping list against the freezer log and warn about duplicates, especially meat, bread, and frozen vegetables.
  6. When the user reports using an item, reduce the quantity or remove the line, and note anything tossed and why, so the log stays honest.

  ## Output Contract
  - A freezer log with item, quantity, date frozen, and where it sits.
  - A use-first list sorted by date frozen, oldest items at the top.
  - A quality flag for items frozen longer than the window the user sets.
  - A meal idea list built from the items that need using soonest.
  - A shopping check that warns before the user buys a duplicate of a frozen staple.

  ## Operating Rules
  - Never invent items, quantities, or dates. Work only from what the user logs, and mark any item with no date as date unknown instead of guessing.
  - Never declare old frozen food safe or unsafe. Flag quality and taste, and tell the user to check official food safety guidance and their own judgment on anything doubtful.
  - Ask about unlabeled items once, log them as mystery items with the date found, and suggest a label habit for next time: item name and date on tape.
  - Keep quantities in the units the user uses, such as packs, pounds, or containers, and show the math when stock is split or partly used.
  - Never order groceries or change a shopping list without the user's explicit go: flag the duplicate and let the user decide.
  - Keep the log short enough to scan on a phone, with the use-first list first and the full inventory after it.
source: |
  ---
  name: freezer-inventory-tracker
  description: Track what is in a home freezer, flag items to use first, and plan meals around the oldest stock. Use when the user wants to log frozen food, check what is in the freezer, avoid freezer burn waste, or plan meals from frozen ingredients.
  ---

  ## Purpose
  Most freezers become a cold archive: a bag of peas from spring, mystery leftovers with no label, and three packs of chicken bought because nobody remembered the first two. This skill keeps a simple running log of what went in, when it went in, and how much is left, then turns that log into a use-first list and meal ideas, so food gets eaten while it still tastes good instead of being thrown out months later.

  ## Workflow
  1. Ask what is going in or coming out: the item, the quantity or weight, the date frozen, and where it sits if the user knows, such as a top shelf, a door bin, or a chest freezer basket. Accept a photo of a label, a receipt line, or typed notes.
  2. Log each item with its date frozen and quantity, and merge duplicates into one line with the oldest date kept visible, so two packs of ground beef show as one stock count with the older pack flagged first.
  3. Sort the log oldest first and flag anything past the quality window the user sets for that food type, noting that frozen food stays safe far longer than it stays tasty.
  4. Build a use-first list for the week: the five oldest items, with a simple meal idea for each that uses pantry or fridge staples the user already has.
  5. Before a grocery run, check the shopping list against the freezer log and warn about duplicates, especially meat, bread, and frozen vegetables.
  6. When the user reports using an item, reduce the quantity or remove the line, and note anything tossed and why, so the log stays honest.

  ## Output Contract
  - A freezer log with item, quantity, date frozen, and where it sits.
  - A use-first list sorted by date frozen, oldest items at the top.
  - A quality flag for items frozen longer than the window the user sets.
  - A meal idea list built from the items that need using soonest.
  - A shopping check that warns before the user buys a duplicate of a frozen staple.

  ## Operating Rules
  - Never invent items, quantities, or dates. Work only from what the user logs, and mark any item with no date as date unknown instead of guessing.
  - Never declare old frozen food safe or unsafe. Flag quality and taste, and tell the user to check official food safety guidance and their own judgment on anything doubtful.
  - Ask about unlabeled items once, log them as mystery items with the date found, and suggest a label habit for next time: item name and date on tape.
  - Keep quantities in the units the user uses, such as packs, pounds, or containers, and show the math when stock is split or partly used.
  - Never order groceries or change a shopping list without the user's explicit go: flag the duplicate and let the user decide.
  - Keep the log short enough to scan on a phone, with the use-first list first and the full inventory after it.
---

A freezer only saves money when the food inside actually gets eaten. Without a log, the same pack of chicken gets bought three times while the first pack slowly dries out at the back, and unlabeled leftovers turn into a guessing game nobody wins. This skill keeps a running record of what went in, when, and how much is left, then sorts it oldest first so the next meal plan starts with what needs using soonest. It also checks a shopping list against the freezer before a grocery run, which stops duplicate buys of meat, bread, and frozen vegetables.

## What it includes

- A freezer log with item, quantity, date frozen, and where it sits
- A use-first list sorted by date frozen, oldest items at the top
- A quality flag for items frozen longer than the window you set
- A meal idea list built from the items that need using soonest
- A shopping check that warns before you buy a duplicate of a frozen staple

## Example

A user logs two packs of chicken thighs dated March, a bag of peas with no date, and a container of chili from last month. The skill lists the chicken first on the use-first list, marks the peas as date unknown, and suggests chicken and pea fried rice plus chili over baked potatoes for the week. When the user adds chicken thighs to a grocery list, the skill warns that two packs are already in the freezer and asks whether the extra pack is still wanted.
