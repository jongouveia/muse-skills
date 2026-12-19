---
title: "Savings Goals Board"
tagline: "Each savings goal on one board: target, amount saved, date, and monthly plan."
category: "money"
type: "space"
author: "Muse Skills editors"
source_url: "https://github.com/jongouveia/muse-skills/blob/main/src/content/entries/savings-goals-board.md"
source_verified: true
origin: "directory"
includes:
  - "A card for each goal"
  - "On track view by target date"
  - "Deposit log and monthly plan"
version: "1.0.0"
date_added: "2026-12-19"
safety_notes: "The Space tracks goals only, moves no money, asks for no account number or login, and shares no goal or amount detail outside the Space."
install_prompt: |
  Build a Space named "Savings Goals Board". Its full spec is below. Build the sections, fields, and views the spec names. Ask me before you connect any app. Confirm when the Space is in my sidebar.

  --- SOURCE ---
  # Savings Goals Board
  ## Purpose
  Keep every savings goal on one board: what each goal is for, the target amount, how much is saved so far, and the date it is needed by, so progress toward each goal reads in one look.
  ## Layout
  - Goal cards: one card per goal with name, target amount, amount saved, amount left, target date, and a progress bar showing the share saved.
  - Each goal holds: name, what it is for, target amount, amount saved, target date, planned amount per month, where the money sits, and a notes field.
  - On track view: goals sorted by target date, each flagged on track, behind, or reached, based on the amount saved against the planned monthly amount.
  - Monthly plan view: the planned monthly amount for every active goal in one list, with the combined monthly total.
  - Deposit log: dated deposits per goal with amount and note, newest first, with a filter by goal. Adding a deposit raises the amount saved on that goal.
  - Counts row: goals on the board, total target, total saved, and goals reached.
  - Add and edit forms for goals and deposits. A goal can be marked reached or paused.
  ## Updates
  None. Manual edits only.
  ## Connections
  None.
  ## Rules
  - Goals only: never tracks spending, bills, income, or account balances.
  - Never moves money, opens an account, or contacts a bank.
  - Never asks for or stores an account number, card number, or login.
  - Quotes amounts and dates as entered; never guesses a figure or promises a goal will be met.
  - Keeps goal and amount detail inside the Space; nothing is posted or shared.
source: |
  # Savings Goals Board
  ## Purpose
  Keep every savings goal on one board: what each goal is for, the target amount, how much is saved so far, and the date it is needed by, so progress toward each goal reads in one look.
  ## Layout
  - Goal cards: one card per goal with name, target amount, amount saved, amount left, target date, and a progress bar showing the share saved.
  - Each goal holds: name, what it is for, target amount, amount saved, target date, planned amount per month, where the money sits, and a notes field.
  - On track view: goals sorted by target date, each flagged on track, behind, or reached, based on the amount saved against the planned monthly amount.
  - Monthly plan view: the planned monthly amount for every active goal in one list, with the combined monthly total.
  - Deposit log: dated deposits per goal with amount and note, newest first, with a filter by goal. Adding a deposit raises the amount saved on that goal.
  - Counts row: goals on the board, total target, total saved, and goals reached.
  - Add and edit forms for goals and deposits. A goal can be marked reached or paused.
  ## Updates
  None. Manual edits only.
  ## Connections
  None.
  ## Rules
  - Goals only: never tracks spending, bills, income, or account balances.
  - Never moves money, opens an account, or contacts a bank.
  - Never asks for or stores an account number, card number, or login.
  - Quotes amounts and dates as entered; never guesses a figure or promises a goal will be met.
  - Keeps goal and amount detail inside the Space; nothing is posted or shared.
---

If you have been asking how Muse can help with finance and money, this Space is the simple end of it: one board in your sidebar for every savings goal you are working toward, with the target, the amount saved, and the date each one is needed by. It tracks goals only, with no spending, bills, or account balances, so it stays a progress board rather than a full money dashboard.

You add each goal once, with what it is for, the target amount, the date, and the amount you plan to set aside each month. Deposits go in the deposit log as you make them, and the card for that goal updates its amount saved, amount left, and progress bar. The on track view sorts goals by target date and flags any that have fallen behind the monthly plan, and the monthly plan view totals what all your active goals ask for each month, so an overcommitted plan is obvious before the month starts.

It pairs with the savings-goal-tracker skill, which works out a monthly amount or checks progress on one goal in chat, so a plan you settle there can land on this board.

## What it includes

- A card for each goal with target, amount saved, amount left, and a progress bar
- On track view sorted by target date, with behind and reached goals flagged
- Deposit log per goal, plus a monthly plan total across every active goal

## Example

Three goals sit on the board: a roof fund at $9,600 of $15,000 needed by October, a trip fund at $2,150 of $3,000 needed by March, and an emergency fund already reached. The on track view flags the roof fund as behind its monthly plan, and the monthly plan view puts the two active goals at $850 a month combined.
