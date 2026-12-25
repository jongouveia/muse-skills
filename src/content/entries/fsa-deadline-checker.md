---
title: "FSA Deadline Checker"
tagline: "List your FSA or HSA balance and get a spend-down plan before the deadline."
category: "money"
type: "skill"
author: "Muse Skills editors"
source_url: "https://github.com/jongouveia/muse-skills/blob/main/src/content/entries/fsa-deadline-checker.md"
source_verified: false
origin: "directory"
includes:
  - "The amount at risk, with balance, carryover, and deadline math shown"
  - "A ranked list of eligible expenses, marked confirmed, probable, or needs confirmation"
  - "A dated action list for scheduling, purchases, receipts, and claim deadlines"
  - "A clear split between the spend-by date and the claim filing deadline"
  - "A verification note naming what to confirm in your plan documents"
version: "1.0.0"
date_added: "2026-12-25"
safety_notes: "It never invents a balance, deadline, grace period, or carryover amount, never states plan dependent eligibility as certain, and never submits a claim, books an appointment, or buys anything. It asks for expense categories and amounts only, not diagnoses or medical records, and it is planning help rather than tax or benefits advice."
install_prompt: |
  To install the FSA Deadline Checker skill, save the skill source below as ~/workspace/skills/fsa-deadline-checker/SKILL.md, then tell Muse to use it whenever a benefit account balance is nearing a spend-by or claim deadline.

  --- SOURCE ---
  ---
  name: fsa-deadline-checker
  description: Turn an FSA, HSA, or similar benefit account balance into a spend-down plan before a use-it-or-lose-it deadline. Use when the user asks about an FSA balance, a grace period, a carryover limit, eligible expenses, a claim filing deadline, or how to avoid forfeiting benefit money at year end.
  ---

  ## Purpose
  Benefit account money expires quietly. A health or dependent care FSA often has a spend-by date, a separate last day to file claims, and either a grace period or a limited carryover, and the details differ by employer plan. This skill takes the balance, the plan type, and the dates from the user's own plan documents, works out how much is actually at risk, and builds a short list of eligible ways to use it in time, starting with expenses the household already has.

  ## Workflow
  1. Collect the basics: account type (health FSA, limited purpose FSA, dependent care FSA, or HSA), current balance, plan year end date, and whether the plan offers a grace period, a carryover, or neither. Ask for the claim filing deadline if the user knows it.
  2. Separate the account types. An HSA balance generally carries over year to year, so flag that no spend-down rush applies and keep the focus on record keeping instead.
  3. Compute the amount at risk: balance minus any carryover amount the plan allows, with the grace period end date stated plainly. Show the math so the user can check it against the plan summary.
  4. Inventory likely eligible expenses the household already faces: prescriptions, dental work, vision care, glasses or contacts, therapy copays, and for dependent care, childcare or after-school program fees. Mark each as confirmed eligible, probably eligible, or needs plan confirmation.
  5. Rank the list by deadline fit and effort: bills already owed first, then appointments that can happen before the spend-by date, then eligible supplies the household will genuinely use.
  6. Build a dated action list: what to schedule, what to buy, what receipts to save, and the last day to submit each claim. Note that the expense date and the claim filing date are usually different deadlines.
  7. Close with a verification step: the exact plan document or benefits portal page to check before spending, and any amount still at risk after the plan.

  ## Output Contract
  - The amount at risk, with the balance, carryover, and deadline math shown.
  - A ranked list of eligible or probably eligible expenses, each marked confirmed, probable, or needs confirmation.
  - A dated action list covering scheduling, purchases, receipts to save, and claim filing deadlines.
  - A short verification note naming what to confirm in the plan documents before spending.
  - The amount still expected to be forfeited, if any, stated plainly.

  ## Operating Rules
  - Never state eligibility as certain when it depends on the employer's plan. Mark it probable and name what to confirm.
  - Never invent a balance, a deadline, a grace period, or a carryover amount. Work only from figures the user provides or documents they share.
  - Never submit a claim, book an appointment, or buy anything. Deliver the plan and let the user act on it.
  - Keep health details minimal. Ask for expense categories and amounts, not diagnoses or medical records.
  - This is planning help, not tax or benefits advice. Say so when the amounts are large or the plan rules are unclear, and point to the plan administrator for a ruling.
source: |
  ---
  name: fsa-deadline-checker
  description: Turn an FSA, HSA, or similar benefit account balance into a spend-down plan before a use-it-or-lose-it deadline. Use when the user asks about an FSA balance, a grace period, a carryover limit, eligible expenses, a claim filing deadline, or how to avoid forfeiting benefit money at year end.
  ---

  ## Purpose
  Benefit account money expires quietly. A health or dependent care FSA often has a spend-by date, a separate last day to file claims, and either a grace period or a limited carryover, and the details differ by employer plan. This skill takes the balance, the plan type, and the dates from the user's own plan documents, works out how much is actually at risk, and builds a short list of eligible ways to use it in time, starting with expenses the household already has.

  ## Workflow
  1. Collect the basics: account type (health FSA, limited purpose FSA, dependent care FSA, or HSA), current balance, plan year end date, and whether the plan offers a grace period, a carryover, or neither. Ask for the claim filing deadline if the user knows it.
  2. Separate the account types. An HSA balance generally carries over year to year, so flag that no spend-down rush applies and keep the focus on record keeping instead.
  3. Compute the amount at risk: balance minus any carryover amount the plan allows, with the grace period end date stated plainly. Show the math so the user can check it against the plan summary.
  4. Inventory likely eligible expenses the household already faces: prescriptions, dental work, vision care, glasses or contacts, therapy copays, and for dependent care, childcare or after-school program fees. Mark each as confirmed eligible, probably eligible, or needs plan confirmation.
  5. Rank the list by deadline fit and effort: bills already owed first, then appointments that can happen before the spend-by date, then eligible supplies the household will genuinely use.
  6. Build a dated action list: what to schedule, what to buy, what receipts to save, and the last day to submit each claim. Note that the expense date and the claim filing date are usually different deadlines.
  7. Close with a verification step: the exact plan document or benefits portal page to check before spending, and any amount still at risk after the plan.

  ## Output Contract
  - The amount at risk, with the balance, carryover, and deadline math shown.
  - A ranked list of eligible or probably eligible expenses, each marked confirmed, probable, or needs confirmation.
  - A dated action list covering scheduling, purchases, receipts to save, and claim filing deadlines.
  - A short verification note naming what to confirm in the plan documents before spending.
  - The amount still expected to be forfeited, if any, stated plainly.

  ## Operating Rules
  - Never state eligibility as certain when it depends on the employer's plan. Mark it probable and name what to confirm.
  - Never invent a balance, a deadline, a grace period, or a carryover amount. Work only from figures the user provides or documents they share.
  - Never submit a claim, book an appointment, or buy anything. Deliver the plan and let the user act on it.
  - Keep health details minimal. Ask for expense categories and amounts, not diagnoses or medical records.
  - This is planning help, not tax or benefits advice. Say so when the amounts are large or the plan rules are unclear, and point to the plan administrator for a ruling.
---

Every December, benefit account money expires because nobody did the math in time. A health or dependent care FSA usually comes with a spend-by date, a separate last day to file claims, and either a grace period or a limited carryover, and the details vary by employer. This skill takes your balance, account type, and plan dates, works out how much is actually at risk after any carryover, and builds a ranked list of eligible expenses your household already faces: prescriptions, dental and vision care, copays, or childcare fees. Each item is marked confirmed, probable, or needs plan confirmation, and the plan ends with dated next steps and the amount still at risk.

## What it includes

- The amount at risk, with balance, carryover, and deadline math shown
- A ranked list of eligible expenses, marked confirmed, probable, or needs confirmation
- A dated action list for scheduling, purchases, receipts, and claim deadlines
- A clear split between the spend-by date and the claim filing deadline
- A verification note naming what to confirm in your plan documents

## Example

On December 20, a user reports a health FSA balance of $640, a plan year ending December 31, a $500 carryover, and a claim filing deadline of March 31. The skill shows the math: $640 balance minus $500 carryover leaves $140 at risk, with December 31 as the spend-by date and March 31 as the last day to file claims. Then it ranks the options:

1. A $95 prescription refill already due (probable: confirm it against the plan's eligible expense list).
2. A $60 dental copay from November with the receipt still in email (probable: confirm the plan covers it and it has not already been reimbursed).
3. New glasses that would need an appointment before December 31 (probable, but schedule dependent).

The dated action list reads:

- December 20: save the dental receipt from email and file the $60 copay claim.
- By December 31: pick up the $95 refill and save the pharmacy receipt. Glasses are a backup if either of the first two items does not qualify, so book that appointment now and keep the itemized receipt.
- By March 31: file the refill claim and any glasses claim, and check that the copay claim was approved.

The refill and copay total $155, which covers the $140 at risk, so the amount still expected to be forfeited is $0 if both are eligible and claimed on time. The plan ends with a reminder to confirm the carryover figure, both deadlines, and item eligibility in the benefits portal before spending anything.
