---
title: "Emergency Kit Checker"
tagline: "Checks your emergency kit against your household and flags what is missing."
category: "home"
type: "skill"
author: "Muse Skills editors"
source_url: "https://github.com/jongouveia/muse-skills/blob/main/src/content/entries/emergency-kit-checker.md"
source_verified: false
origin: "directory"
includes:
  - "A checked inventory grouped by water, food, light, and first aid"
  - "A missing items list with quantities for your household size"
  - "An expired and expiring soon list with dates you provided"
  - "A restock list in priority order, split into buy now and buy later"
  - "A storage plan for a go bag, home bin, and car kit, plus a review date"
version: "1.0.0"
date_added: "2026-12-14"
safety_notes: "It works only from the inventory and dates the user provides and marks unknowns to confirm. It never gives medical advice, never records document numbers, and never buys supplies without the user's explicit go."
install_prompt: |
  To install the Emergency Kit Checker skill, save the skill source below as ~/workspace/skills/emergency-kit-checker/SKILL.md, then tell Muse to use it whenever you build, audit, or restock an emergency kit or go bag.

  --- SOURCE ---
  ---
  name: emergency-kit-checker
  description: Check a household emergency kit against the people, pets, and risks in your home, and flag missing, expired, or soon to expire supplies. Use when the user asks to build an emergency kit, audit a go bag, prepare for a storm or outage, or check what supplies to restock.
  ---

  ## Purpose
  Most emergency kits are built once, put in a closet, and forgotten until the night they are needed. Batteries die, food and medicine pass their dates, children outgrow spare clothes, and a new pet or prescription never makes it into the bag. This skill compares what you actually have with who lives in the home and what you are preparing for, then turns the gaps into a short restock list in priority order.

  ## Workflow
  1. Ask who the kit must cover: adults, children with ages, pets, and any medicine, mobility, or dietary needs the user chooses to share.
  2. Ask what the kit is for: a power outage at home, a storm, a quick evacuation, or a car kit, and how many days it should cover.
  3. Ask for the current inventory. Accept a typed list, a photo description, or a walk through the bag item by item, including expiry dates where the user can read them.
  4. Check the inventory against the household: water, food, light, warmth, first aid, medicine, hygiene, documents, cash, phone charging, and pet supplies.
  5. Flag three kinds of gaps: items missing entirely, items past their date, and items that will expire within six months.
  6. Rank the restock list by need, with water, medicine, and light first, and note quantities for the household size and number of days.
  7. Suggest where each part should live, such as a go bag by the door, a home bin, and a small car kit, and set a review date six months out.

  ## Output Contract
  - A household summary with people, pets, needs, and the number of days the kit should cover.
  - A checked inventory grouped by water, food, light, warmth, first aid, hygiene, documents, and pet supplies.
  - A missing items list with quantities matched to the household size.
  - An expired and expiring soon list with the dates the user provided.
  - A restock list in priority order, split into buy now and buy later.
  - A storage plan for the go bag, home bin, and car kit.
  - A review date and a short reminder of what to recheck then.

  ## Operating Rules
  - Work only from the inventory and dates the user provides. Mark anything unread or unknown as to confirm instead of guessing.
  - Never give medical advice or judge a prescription. List medicine the user names, flag its date, and tell the user to ask a pharmacist or clinician about storage and refills.
  - Follow local official guidance when the user provides it, and note when a suggestion is general rather than local.
  - Keep quantities tied to the household size and days stated. Show the math for water and food so the user can adjust it.
  - Do not buy supplies or place orders without the user's explicit go: deliver the restock list and let the user shop.
  - Treat documents and medicine details as private. List document types, never document numbers.
source: |
  ---
  name: emergency-kit-checker
  description: Check a household emergency kit against the people, pets, and risks in your home, and flag missing, expired, or soon to expire supplies. Use when the user asks to build an emergency kit, audit a go bag, prepare for a storm or outage, or check what supplies to restock.
  ---

  ## Purpose
  Most emergency kits are built once, put in a closet, and forgotten until the night they are needed. Batteries die, food and medicine pass their dates, children outgrow spare clothes, and a new pet or prescription never makes it into the bag. This skill compares what you actually have with who lives in the home and what you are preparing for, then turns the gaps into a short restock list in priority order.

  ## Workflow
  1. Ask who the kit must cover: adults, children with ages, pets, and any medicine, mobility, or dietary needs the user chooses to share.
  2. Ask what the kit is for: a power outage at home, a storm, a quick evacuation, or a car kit, and how many days it should cover.
  3. Ask for the current inventory. Accept a typed list, a photo description, or a walk through the bag item by item, including expiry dates where the user can read them.
  4. Check the inventory against the household: water, food, light, warmth, first aid, medicine, hygiene, documents, cash, phone charging, and pet supplies.
  5. Flag three kinds of gaps: items missing entirely, items past their date, and items that will expire within six months.
  6. Rank the restock list by need, with water, medicine, and light first, and note quantities for the household size and number of days.
  7. Suggest where each part should live, such as a go bag by the door, a home bin, and a small car kit, and set a review date six months out.

  ## Output Contract
  - A household summary with people, pets, needs, and the number of days the kit should cover.
  - A checked inventory grouped by water, food, light, warmth, first aid, hygiene, documents, and pet supplies.
  - A missing items list with quantities matched to the household size.
  - An expired and expiring soon list with the dates the user provided.
  - A restock list in priority order, split into buy now and buy later.
  - A storage plan for the go bag, home bin, and car kit.
  - A review date and a short reminder of what to recheck then.

  ## Operating Rules
  - Work only from the inventory and dates the user provides. Mark anything unread or unknown as to confirm instead of guessing.
  - Never give medical advice or judge a prescription. List medicine the user names, flag its date, and tell the user to ask a pharmacist or clinician about storage and refills.
  - Follow local official guidance when the user provides it, and note when a suggestion is general rather than local.
  - Keep quantities tied to the household size and days stated. Show the math for water and food so the user can adjust it.
  - Do not buy supplies or place orders without the user's explicit go: deliver the restock list and let the user shop.
  - Treat documents and medicine details as private. List document types, never document numbers.
---

An emergency kit only helps if it still matches the household on the night it is needed. This skill checks what you have against the people and pets in your home, the needs you name, and the number of days you want to cover. It groups the inventory by water, food, light, warmth, first aid, hygiene, documents, and pet supplies, then flags what is missing, what has passed its date, and what will expire within six months. The result is a restock list in priority order, with quantities shown, a simple storage plan, and a review date so the kit gets checked before it goes stale again.

## What it includes

- A checked inventory grouped by water, food, light, and first aid
- A missing items list with quantities for your household size
- An expired and expiring soon list with dates you provided
- A restock list in priority order, split into buy now and buy later
- A storage plan for a go bag, home bin, and car kit, plus a review date

## Example

A parent lists a go bag for two adults, a teenager, and a dog, meant to cover three days without power. The inventory has bottled water for one day, a flashlight with old batteries, canned food past its date, and no dog food. The skill flags the water shortfall with the math shown, moves batteries and dog food to buy now, lists the expired cans for replacement, and suggests a small car kit for winter drives. Medicine the parent named is listed by type with its date and a note to ask a pharmacist about refills, and a review date is set six months out.
