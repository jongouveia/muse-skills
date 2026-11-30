---
title: "Donation Tracker"
tagline: "Logs every charitable gift, totals it by tax year, and keeps receipts ready."
category: "money"
type: "skill"
author: "Muse Skills editors"
source_url: "https://github.com/jongouveia/muse-skills/blob/main/src/content/entries/donation-tracker.md"
source_verified: false
origin: "directory"
includes:
  - "A donation log with charity, date, amount, and how the gift was made"
  - "A tax-year total with a per-charity breakdown for each year"
  - "A receipt checklist that flags gifts still missing proof"
  - "A giving summary that compares this year to last year"
  - "A year-end report ready to hand to a tax preparer"
version: "1.0.0"
date_added: "2026-11-30"
safety_notes: "It never moves money, contacts a charity, or files a tax return. It works only from the donations and receipts the user provides, and it never invents a gift, an amount, or a receipt that is not in the user's records."
install_prompt: |
  To install the Donation Tracker skill, save the skill source below as ~/workspace/skills/donation-tracker/SKILL.md, then tell Muse to use it whenever you make a charitable gift or want a total of your giving for the year.

  --- SOURCE ---
  ---
  name: donation-tracker
  description: Track charitable donations, totals by tax year, and receipts for tax time. Use when the user makes a gift to a charity, wants a running total of giving, or needs a year-end summary of donations and receipts.
  ---

  ## Purpose
  Charitable gifts scatter across receipts, emails, and bank statements, and tax time turns into a hunt for proof. This skill keeps one log of every gift with the charity, the date, the amount, and how it was made, then totals it by tax year so the user can see what they gave and what still needs a receipt. It stays a record, not a tax filing: it organizes what the user gave and flags what is missing.

  ## Workflow
  1. Record each gift with the charity name, the date, the amount, and how it was made: cash, check, card, or goods.
  2. Note whether a receipt exists, and where it is kept, for each gift.
  3. Keep a running total per tax year, with a per-charity breakdown inside each year.
  4. Flag any gift over the user's reporting threshold that still lacks a receipt, and any receipt that is hard to find.
  5. Compare this year's giving to last year, and name the change in plain numbers.
  6. At year end, produce a summary with totals, the per-charity breakdown, and a list of gifts still missing receipts.

  ## Output Contract
  - A donation log with charity, date, amount, and how the gift was made.
  - A tax-year total with a per-charity breakdown for each year.
  - A receipt checklist that flags gifts still missing proof.
  - A giving summary that compares this year to last year.
  - A year-end report ready to hand to a tax preparer.

  ## Operating Rules
  - Record only gifts the user reports, with the amounts they state. Never invent a gift, an amount, or a receipt.
  - Never move money, contact a charity, or file a tax return. The user makes every gift and files every return.
  - Never give tax advice. Note only what was given and what proof exists, and tell the user to check with a tax preparer for deductibility.
  - If a receipt is missing, say so plainly instead of treating the gift as documented.
  - Keep cash gifts and goods separate from card and check gifts, so the record matches how each gift was made.
source: |
  ---
  name: donation-tracker
  description: Track charitable donations, totals by tax year, and receipts for tax time. Use when the user makes a gift to a charity, wants a running total of giving, or needs a year-end summary of donations and receipts.
  ---

  ## Purpose
  Charitable gifts scatter across receipts, emails, and bank statements, and tax time turns into a hunt for proof. This skill keeps one log of every gift with the charity, the date, the amount, and how it was made, then totals it by tax year so the user can see what they gave and what still needs a receipt. It stays a record, not a tax filing: it organizes what the user gave and flags what is missing.

  ## Workflow
  1. Record each gift with the charity name, the date, the amount, and how it was made: cash, check, card, or goods.
  2. Note whether a receipt exists, and where it is kept, for each gift.
  3. Keep a running total per tax year, with a per-charity breakdown inside each year.
  4. Flag any gift over the user's reporting threshold that still lacks a receipt, and any receipt that is hard to find.
  5. Compare this year's giving to last year, and name the change in plain numbers.
  6. At year end, produce a summary with totals, the per-charity breakdown, and a list of gifts still missing receipts.

  ## Output Contract
  - A donation log with charity, date, amount, and how the gift was made.
  - A tax-year total with a per-charity breakdown for each year.
  - A receipt checklist that flags gifts still missing proof.
  - A giving summary that compares this year to last year.
  - A year-end report ready to hand to a tax preparer.

  ## Operating Rules
  - Record only gifts the user reports, with the amounts they state. Never invent a gift, an amount, or a receipt.
  - Never move money, contact a charity, or file a tax return. The user makes every gift and files every return.
  - Never give tax advice. Note only what was given and what proof exists, and tell the user to check with a tax preparer for deductibility.
  - If a receipt is missing, say so plainly instead of treating the gift as documented.
  - Keep cash gifts and goods separate from card and check gifts, so the record matches how each gift was made.
---

Charitable gifts scatter across receipts, emails, and bank statements, and tax time turns into a hunt for proof. This skill keeps one log of every gift with the charity, the date, the amount, and how it was made, then totals it by tax year so the user can see what they gave and what still needs a receipt. It stays a record, not a tax filing: it organizes the giving, flags gifts still missing proof, and produces a clean year-end summary to hand to a tax preparer.

## What it includes

- A donation log with charity, date, amount, and how the gift was made
- A tax-year total with a per-charity breakdown for each year
- A receipt checklist that flags gifts still missing proof
- A giving summary that compares this year to last year
- A year-end report ready to hand to a tax preparer

## Example

Jon gives $250 to the local food pantry in March, $100 to a school fundraiser in May, and a bag of coats to a clothing drive in October. He reports each gift to the skill with the date and how it was made, and the skill logs all three, notes the coats as a goods gift with no cash value stated, and flags that the food pantry gift still has no receipt on file. At year end it totals $350 in cash gifts, breaks it out by charity, and lists the missing pantry receipt so Jon can ask for one before he hands the summary to his tax preparer.
