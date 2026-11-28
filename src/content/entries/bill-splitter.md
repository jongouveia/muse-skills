---
title: "Bill Splitter"
tagline: "Splits a shared bill fairly and shows who owes whom, with one settle-up plan."
category: "money"
type: "skill"
author: "Muse Skills editors"
source_url: "https://github.com/jongouveia/muse-skills/blob/main/src/content/entries/bill-splitter.md"
source_verified: false
origin: "directory"
includes:
  - "A per-person total with the split rule shown"
  - "A settle-up plan with the fewest payments that clear every balance"
  - "A note on tax and tip and how they were divided"
  - "A record of who already paid and who was credited"
  - "A short summary ready to paste into a group chat"
version: "1.0.0"
date_added: "2026-11-28"
safety_notes: "It never moves money, contacts anyone, or sends a payment request. It works only from the amounts and people you provide, and it never invents a payment or a promise to pay."
install_prompt: |
  To install the Bill Splitter skill, save the skill source below as ~/workspace/skills/bill-splitter/SKILL.md, then tell Muse to use it whenever you want to split a bill, settle a shared expense, or work out who owes whom after a group cost.

  --- SOURCE ---
  ---
  name: bill-splitter
  description: Split a shared bill or group expense fairly among friends, family, or roommates, and produce a settle-up plan that shows who owes whom. Use when the user wants to split a restaurant check, a shared household bill, or a group trip cost, or asks who owes what after a shared expense.
  ---

  ## Purpose
  Splitting a bill by hand turns a good dinner into a math argument. This skill takes the people, the total, and any items assigned to one person, then works out each share and the fewest payments that settle everyone. It handles tax and tip the way you say, credits whoever already paid, and hands back a short summary you can paste into the group chat so nobody has to chase anyone.

  ## Workflow
  1. Take the people involved and the total, plus any items assigned to one person.
  2. Apply the split rule the user picks: even split, by item, by share, or by custom amounts.
  3. Add tax and tip the way the user says: split evenly or in proportion to each share.
  4. Subtract anything already paid, and credit the person who covered the bill.
  5. Work out the balances: who owes whom, and the fewest payments that settle everyone.
  6. Return the settle-up plan with the amount, the payer, and the receiver for each payment.

  ## Output Contract
  - A per-person total with the split rule shown.
  - A settle-up plan with the fewest payments that clear every balance.
  - A note on tax and tip and how they were divided.
  - A record of who already paid and who was credited.
  - A short summary the user can paste into a group chat.

  ## Operating Rules
  - Work only from the amounts and people the user provides. Never guess a price or invent a payment.
  - Never move money, contact anyone, or send a payment request.
  - Show the math for each person's share so anyone can check it.
  - If the numbers do not add up, say so and show the gap instead of forcing a balance.
  - Keep the settle-up plan to the fewest payments that clear every balance.
source: |
  ---
  name: bill-splitter
  description: Split a shared bill or group expense fairly among friends, family, or roommates, and produce a settle-up plan that shows who owes whom. Use when the user wants to split a restaurant check, a shared household bill, or a group trip cost, or asks who owes what after a shared expense.
  ---

  ## Purpose
  Splitting a bill by hand turns a good dinner into a math argument. This skill takes the people, the total, and any items assigned to one person, then works out each share and the fewest payments that settle everyone. It handles tax and tip the way you say, credits whoever already paid, and hands back a short summary you can paste into the group chat so nobody has to chase anyone.

  ## Workflow
  1. Take the people involved and the total, plus any items assigned to one person.
  2. Apply the split rule the user picks: even split, by item, by share, or by custom amounts.
  3. Add tax and tip the way the user says: split evenly or in proportion to each share.
  4. Subtract anything already paid, and credit the person who covered the bill.
  5. Work out the balances: who owes whom, and the fewest payments that settle everyone.
  6. Return the settle-up plan with the amount, the payer, and the receiver for each payment.

  ## Output Contract
  - A per-person total with the split rule shown.
  - A settle-up plan with the fewest payments that clear every balance.
  - A note on tax and tip and how they were divided.
  - A record of who already paid and who was credited.
  - A short summary the user can paste into a group chat.

  ## Operating Rules
  - Work only from the amounts and people the user provides. Never guess a price or invent a payment.
  - Never move money, contact anyone, or send a payment request.
  - Show the math for each person's share so anyone can check it.
  - If the numbers do not add up, say so and show the gap instead of forcing a balance.
  - Keep the settle-up plan to the fewest payments that clear every balance.
---

Splitting a bill by hand turns a good dinner into a math argument. This skill takes the people, the total, and any items assigned to one person, then works out each share and the fewest payments that settle everyone. It handles tax and tip the way you say, credits whoever already paid, and hands back a short summary you can paste into the group chat so nobody has to chase anyone. Uneven orders, one person covering the card, a shared household bill, or a group trip cost: it shows the math for every share so anyone can check it.

## What it includes

- A per-person total with the split rule shown
- A settle-up plan with the fewest payments that clear every balance
- A note on tax and tip and how they were divided
- A record of who already paid and who was credited
- A short summary ready to paste into a group chat

## Example

Jon and two friends split a dinner bill of 120 dollars plus 24 dollars in tax and tip, 144 dollars in total. One friend had a 30 dollar steak, Jon and the other friend shared the remaining 90 dollars, and Jon put the whole bill on his card. The skill returns:

- **Per-person totals, split by item:** the steak eater's item is 30 dollars and Jon and the other friend each have 45 dollars of the shared items.
- **Tax and tip note:** the 24 dollars is split in proportion to each share, which is 20 percent on top of each item total. That makes 36 dollars for the steak eater, 54 dollars for Jon, and 54 dollars for the other friend, which adds up to 144 dollars.
- **Paid and credited:** Jon paid the full 144 dollars and is credited for it, so his own 54 dollar share comes off what he is owed.
- **Settle-up plan, two payments:** the steak eater pays Jon 36 dollars, and the other friend pays Jon 54 dollars, 90 dollars in total.
- **Group chat summary:** a short message Jon can paste into the chat with the two payments and each person's total.

The math is shown line by line, so anyone can check it.
