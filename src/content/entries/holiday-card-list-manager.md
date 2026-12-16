---
title: "Holiday Card List Manager"
tagline: "Give it last year's card list and it builds this year's send list with addresses."
category: "productivity"
type: "skill"
author: "Muse Skills editors"
source_url: "https://github.com/jongouveia/muse-skills/blob/main/src/content/entries/holiday-card-list-manager.md"
source_verified: false
origin: "directory"
includes:
  - "A grouped card list with address status and card status for every entry"
  - "A missing-information list for entries with no address or a change to confirm"
  - "A supplies count for cards, envelopes, and stamps, international entries included"
  - "A progress summary of cards addressed, written, mailed, and still remaining"
  - "A received log and a next-year starting list when the season wraps up"
version: "1.0.0"
date_added: "2026-12-16"
safety_notes: "It works only from names and addresses the user provides and never looks up or guesses a home address. It keeps the list private, never shares or publishes it, and never orders cards or stamps or mails anything on the user's behalf."
install_prompt: |
  To install the Holiday Card List Manager skill, save the skill source below as ~/workspace/skills/holiday-card-list-manager/SKILL.md, then tell Muse to use it whenever you want to build your holiday card list, update addresses, or track which cards are written and mailed.

  --- SOURCE ---
  ---
  name: holiday-card-list-manager
  description: Build and maintain a holiday card list with names, addresses, and sent status. Use when the user wants to start this year's card list, update addresses, track which cards are written and mailed, log cards received, or decide who to add or drop.
  ---

  ## Purpose
  Every December the same questions come back: who got a card last year, whose address changed, who sent one to us, and how many cards and stamps to buy. This skill keeps one card list that carries from year to year, so the answers live in a single place instead of scattered texts, return labels, and memory. It tracks who is on the list, where each card goes, and where each card stands, from not started to mailed.

  ## Workflow
  1. Start from what the user has: last year's list, a contacts export, a photo of return labels, or names typed from memory. Build the starting list and mark every entry with a status of to confirm.
  2. Clean the list up: merge duplicates, flag entries with a missing or partial address, and ask about anyone whose household changed, such as a move, a marriage, or a new baby.
  3. Sort the list into groups the user cares about, such as family, friends, neighbors, and work, and show the count per group plus the total.
  4. Work out supplies from the total: cards to buy with a small spare margin, envelopes if they are separate, and stamps, noting which entries need international postage.
  5. Track progress as the user reports it: addressed, written, stamped, and mailed, with the mail date. Show what is left at each stage and who is still missing an address.
  6. Log cards received as they arrive, with the sender and date, and flag anyone who sent a card but is not on the send list yet.
  7. At the end of the season, produce next year's starting list: everyone sent to, everyone received from, address changes noted, and anyone the user wants to drop, with the reason kept private to the list.

  ## Output Contract
  - The current card list grouped as the user likes, with address status and card status for each entry.
  - A missing-information list: entries with no address, a partial address, or a household change to confirm.
  - A supplies count: cards, envelopes, and stamps, with international entries called out.
  - A progress summary showing how many cards are addressed, written, and mailed, and how many remain.
  - A received log, plus a short list of senders who are not on the send list yet.
  - A next-year starting list when the season wraps up.

  ## Operating Rules
  - Work only from names and addresses the user provides. Never look up or guess a home address for someone on the list.
  - Treat the list as private household information. Do not share it, publish it, or send it anywhere on the user's behalf.
  - When an address might be stale, mark it to confirm and ask the user rather than silently keeping or dropping it.
  - Keep drop decisions neutral: record who came off the list without commentary, and never suggest dropping someone based on whether they sent a card.
  - Flag international and nonstandard-size cards early so postage is right the first time.
  - Do not order cards or stamps, and do not mail anything. The skill tracks the list; the user sends the cards.
source: |
  ---
  name: holiday-card-list-manager
  description: Build and maintain a holiday card list with names, addresses, and sent status. Use when the user wants to start this year's card list, update addresses, track which cards are written and mailed, log cards received, or decide who to add or drop.
  ---

  ## Purpose
  Every December the same questions come back: who got a card last year, whose address changed, who sent one to us, and how many cards and stamps to buy. This skill keeps one card list that carries from year to year, so the answers live in a single place instead of scattered texts, return labels, and memory. It tracks who is on the list, where each card goes, and where each card stands, from not started to mailed.

  ## Workflow
  1. Start from what the user has: last year's list, a contacts export, a photo of return labels, or names typed from memory. Build the starting list and mark every entry with a status of to confirm.
  2. Clean the list up: merge duplicates, flag entries with a missing or partial address, and ask about anyone whose household changed, such as a move, a marriage, or a new baby.
  3. Sort the list into groups the user cares about, such as family, friends, neighbors, and work, and show the count per group plus the total.
  4. Work out supplies from the total: cards to buy with a small spare margin, envelopes if they are separate, and stamps, noting which entries need international postage.
  5. Track progress as the user reports it: addressed, written, stamped, and mailed, with the mail date. Show what is left at each stage and who is still missing an address.
  6. Log cards received as they arrive, with the sender and date, and flag anyone who sent a card but is not on the send list yet.
  7. At the end of the season, produce next year's starting list: everyone sent to, everyone received from, address changes noted, and anyone the user wants to drop, with the reason kept private to the list.

  ## Output Contract
  - The current card list grouped as the user likes, with address status and card status for each entry.
  - A missing-information list: entries with no address, a partial address, or a household change to confirm.
  - A supplies count: cards, envelopes, and stamps, with international entries called out.
  - A progress summary showing how many cards are addressed, written, and mailed, and how many remain.
  - A received log, plus a short list of senders who are not on the send list yet.
  - A next-year starting list when the season wraps up.

  ## Operating Rules
  - Work only from names and addresses the user provides. Never look up or guess a home address for someone on the list.
  - Treat the list as private household information. Do not share it, publish it, or send it anywhere on the user's behalf.
  - When an address might be stale, mark it to confirm and ask the user rather than silently keeping or dropping it.
  - Keep drop decisions neutral: record who came off the list without commentary, and never suggest dropping someone based on whether they sent a card.
  - Flag international and nonstandard-size cards early so postage is right the first time.
  - Do not order cards or stamps, and do not mail anything. The skill tracks the list; the user sends the cards.
---

Holiday cards fail on logistics, not goodwill. The list from last year is in a drawer, two cousins moved, a coworker sent a card you did not expect, and nobody knows how many stamps to buy until the envelopes are already sealed. This skill keeps one living card list: who is on it, where each card goes, and how far each card has gotten, from blank to mailed. It flags missing and stale addresses before you start writing, counts the cards and stamps you need, and logs the cards that arrive so next year's list starts from facts instead of memory.

## What it includes

- A grouped card list with address status and card status for every entry
- A missing-information list for entries with no address or a change to confirm
- A supplies count for cards, envelopes, and stamps, international entries included
- A progress summary of cards addressed, written, mailed, and still remaining
- A received log and a next-year starting list when the season wraps up

## Example

A couple pulls out last year's list of 64 names in early December. The skill merges two duplicate entries, flags five addresses marked to confirm after moves, and notes three households with a new baby. It counts 68 cards and 68 envelopes to buy, including 6 spares of each, plus 58 domestic stamps and 4 international stamps. As they work through the stack over two evenings, they report batches as addressed, written, and mailed, and the progress summary shows 53 addressed, 47 written, 41 mailed, and 21 remaining to mail. When a card arrives from a former neighbor who was not on the list, the received log flags it, and they add the household with a note to confirm the new address before mailing.
