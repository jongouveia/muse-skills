---
title: "Borrowed Item Tracker"
tagline: "Tracks what you lent out, who has it, and when it is due back."
category: "home"
type: "skill"
author: "Muse Skills editors"
source_url: "https://github.com/jongouveia/muse-skills/blob/main/src/content/entries/borrowed-item-tracker.md"
source_verified: false
origin: "directory"
includes:
  - "A loan log with item, borrower, date lent, and return date"
  - "A list of everything still out, sorted by return date, soonest first"
  - "An overdue flag for items past their return date, with how many days late"
  - "A returned-items record with the date and the condition on return"
  - "A nudge list with the borrower, the item, and how long it has been out"
version: "1.0.0"
date_added: "2026-12-01"
safety_notes: "It never contacts a borrower or sends a message for the user. It works only from the loans the user reports, and it never invents a loan, a borrower, or a return date."
install_prompt: |
  To install the Borrowed Item Tracker skill, save the skill source below as ~/workspace/skills/borrowed-item-tracker/SKILL.md, then tell Muse to use it whenever you lend something out or want to know what is still out on loan.

  --- SOURCE ---
  ---
  name: borrowed-item-tracker
  description: Track items you lent to friends and family, who has each one, and when it is due back. Use when the user lends something out, wants to know where a borrowed item is, or needs a nudge list of items still out.
  ---

  ## Purpose
  Tools, books, chargers, and games leave the house on a promise and never come back, because nobody remembers who took them or when they were due. This skill keeps one log of every loan with the item, the borrower, the date it went out, and the date it should come back, then flags what is overdue and builds a short nudge list of who to ask about what. It stays a record, not a messenger: it organizes the loans and tells the user what is still out, and the user does every ask.

  ## Workflow
  1. Record each loan with the item, who borrowed it, the date lent, and the date it is due back.
  2. Note the item's condition and any value the user states, so a return can be checked against it.
  3. Keep a list of everything still out, sorted by the return date, soonest first.
  4. Flag items past their return date, and items with no return date set.
  5. When an item comes back, mark it returned with the date, and note any damage or wear the user reports.
  6. Produce a nudge list: who to ask, about what, and how long it has been out.

  ## Output Contract
  - A loan log with item, borrower, date lent, and return date.
  - A list of everything still out, sorted by return date, soonest first.
  - An overdue flag for items past their return date, with how many days late.
  - A returned-items record with the date and the condition on return.
  - A nudge list with the borrower, the item, and how long it has been out.

  ## Operating Rules
  - Record only loans the user reports, with the borrower and dates they state. Never invent a loan, a borrower, or a return date.
  - Never contact a borrower or send a message for the user. The user does every ask.
  - If no return date was set, say so plainly instead of guessing one.
  - Keep a returned item on the record with its return date, so the history stays complete.
  - Never assign a value to an item the user did not state.
source: |
  ---
  name: borrowed-item-tracker
  description: Track items you lent to friends and family, who has each one, and when it is due back. Use when the user lends something out, wants to know where a borrowed item is, or needs a nudge list of items still out.
  ---

  ## Purpose
  Tools, books, chargers, and games leave the house on a promise and never come back, because nobody remembers who took them or when they were due. This skill keeps one log of every loan with the item, the borrower, the date it went out, and the date it should come back, then flags what is overdue and builds a short nudge list of who to ask about what. It stays a record, not a messenger: it organizes the loans and tells the user what is still out, and the user does every ask.

  ## Workflow
  1. Record each loan with the item, who borrowed it, the date lent, and the date it is due back.
  2. Note the item's condition and any value the user states, so a return can be checked against it.
  3. Keep a list of everything still out, sorted by the return date, soonest first.
  4. Flag items past their return date, and items with no return date set.
  5. When an item comes back, mark it returned with the date, and note any damage or wear the user reports.
  6. Produce a nudge list: who to ask, about what, and how long it has been out.

  ## Output Contract
  - A loan log with item, borrower, date lent, and return date.
  - A list of everything still out, sorted by return date, soonest first.
  - An overdue flag for items past their return date, with how many days late.
  - A returned-items record with the date and the condition on return.
  - A nudge list with the borrower, the item, and how long it has been out.

  ## Operating Rules
  - Record only loans the user reports, with the borrower and dates they state. Never invent a loan, a borrower, or a return date.
  - Never contact a borrower or send a message for the user. The user does every ask.
  - If no return date was set, say so plainly instead of guessing one.
  - Keep a returned item on the record with its return date, so the history stays complete.
  - Never assign a value to an item the user did not state.
---

Tools, books, chargers, and games leave the house on a promise and never come back, because nobody remembers who took them or when they were due. This skill keeps one log of every loan with the item, the borrower, the date it went out, and the date it should come back, then flags what is overdue and builds a short nudge list of who to ask about what. It stays a record, not a messenger: it organizes the loans and tells the user what is still out, and the user does every ask.

## What it includes

- A loan log with item, borrower, date lent, and return date
- A list of everything still out, sorted by return date, soonest first
- An overdue flag for items past their return date, with how many days late
- A returned-items record with the date and the condition on return
- A nudge list with the borrower, the item, and how long it has been out

## Example

Jon lends his cordless drill to a neighbor on Saturday, his copy of a cookbook to his sister, and a phone charger to a coworker. He reports each loan to the skill with the date and the return date he agreed on, and the skill logs all three and sorts them by the soonest return date. Two weeks later the drill is three days past due, so the skill flags it on the overdue list with the neighbor's name and the number of days late, and Jon sends the nudge himself. When the charger comes back, the skill marks it returned with the date, and the loan stays on the record.
