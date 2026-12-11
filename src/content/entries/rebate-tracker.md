---
title: "Rebate Tracker"
tagline: "Tracks every rebate deadline and payout, so no claim expires unfiled."
category: "shopping"
type: "skill"
author: "Muse Skills editors"
source_url: "https://github.com/jongouveia/muse-skills/blob/main/src/content/entries/rebate-tracker.md"
source_verified: false
origin: "directory"
includes:
  - "A rebate log with product, store, purchase date, amount, and filing deadline"
  - "A filing checklist for each claim, with the proof required and what is missing"
  - "A deadline list sorted soonest first, flagging unfiled claims due soon"
  - "A filed-claim record with confirmation number and promised payout window"
  - "A payout record with amount received and any shortfall to chase"
version: "1.0.0"
date_added: "2026-12-11"
safety_notes: "It never invents a rebate amount, deadline, or offer term: it works only from the receipt, form, or offer page the user provides. It never files a claim or enters personal details on a rebate portal without the user's explicit go, and it never suggests backdating or altering proof."
install_prompt: |
  To install the Rebate Tracker skill, save the skill source below as ~/workspace/skills/rebate-tracker/SKILL.md, then tell Muse to use it whenever you buy something with a rebate, file a claim, or check whether a payout arrived.

  --- SOURCE ---
  ---
  name: rebate-tracker
  description: Track mail-in and online rebates from purchase to payout, with filing deadlines, required proof, and status checks. Use when the user buys something with a rebate, wants to file a rebate claim, check whether a rebate arrived, or avoid missing a rebate deadline.
  ---

  ## Purpose
  A rebate only saves money if the claim actually gets filed, approved, and paid. The paperwork is easy to lose: a receipt in a drawer, a barcode on a box that went out with the recycling, and a filing deadline that passes while the product is still new. This skill keeps one log for every rebate, with the amount, the deadline, the proof each claim needs, and where it stands, so the money comes back instead of expiring unclaimed.

  ## Workflow
  1. Ask what was bought, where, and when, plus the rebate amount and how the claim is filed: online portal, mail-in form, or an app. Accept a photo of the receipt, the rebate form, or the offer page.
  2. Log each rebate with the purchase date, the filing deadline, the expected payout date or window, and the proof required, such as a receipt copy, a barcode cut from the box, or an invoice number.
  3. Build a filing checklist for each claim, in the order the proof is gathered, and flag any item that could be thrown away by mistake, especially packaging with the barcode.
  4. Sort open claims by filing deadline, soonest first, and flag anything due within fourteen days that is not filed yet.
  5. When the user files a claim, record the date filed, the confirmation or tracking number, and the promised payout window, then set a check-back date just after that window ends.
  6. When a payout arrives, record the amount and form, such as a check, a prepaid card, or a deposit, and note any shortfall against the promised amount so the user can follow up.
  7. For prepaid cards, log the balance and expiry date, and remind the user before the card expires with money still on it.

  ## Output Contract
  - A rebate log with product, store, purchase date, rebate amount, and filing deadline.
  - A filing checklist for each claim, with the proof required and what is still missing.
  - A deadline list sorted soonest first, with unfiled claims due within fourteen days flagged.
  - A filed-claim record with confirmation number and promised payout window.
  - A payout record with amount received, form of payment, and any shortfall to chase.

  ## Operating Rules
  - Never invent a rebate amount, deadline, or offer term. Work only from the receipt, form, or offer page the user provides, and mark anything unread as unknown.
  - Never file a claim, create an account, or enter personal details on a rebate portal without the user's explicit go: prepare the checklist and let the user submit.
  - Warn before packaging is discarded when a claim needs the barcode or a label from the box.
  - Keep confirmation numbers and dates exactly as given, and show the math when a payout differs from the promised amount.
  - Treat a missed deadline as closed, record what was lost, and do not suggest backdating or altering proof.
  - Keep the log short enough to scan, with deadlines first and paid claims moved to a closed section.
source: |
  ---
  name: rebate-tracker
  description: Track mail-in and online rebates from purchase to payout, with filing deadlines, required proof, and status checks. Use when the user buys something with a rebate, wants to file a rebate claim, check whether a rebate arrived, or avoid missing a rebate deadline.
  ---

  ## Purpose
  A rebate only saves money if the claim actually gets filed, approved, and paid. The paperwork is easy to lose: a receipt in a drawer, a barcode on a box that went out with the recycling, and a filing deadline that passes while the product is still new. This skill keeps one log for every rebate, with the amount, the deadline, the proof each claim needs, and where it stands, so the money comes back instead of expiring unclaimed.

  ## Workflow
  1. Ask what was bought, where, and when, plus the rebate amount and how the claim is filed: online portal, mail-in form, or an app. Accept a photo of the receipt, the rebate form, or the offer page.
  2. Log each rebate with the purchase date, the filing deadline, the expected payout date or window, and the proof required, such as a receipt copy, a barcode cut from the box, or an invoice number.
  3. Build a filing checklist for each claim, in the order the proof is gathered, and flag any item that could be thrown away by mistake, especially packaging with the barcode.
  4. Sort open claims by filing deadline, soonest first, and flag anything due within fourteen days that is not filed yet.
  5. When the user files a claim, record the date filed, the confirmation or tracking number, and the promised payout window, then set a check-back date just after that window ends.
  6. When a payout arrives, record the amount and form, such as a check, a prepaid card, or a deposit, and note any shortfall against the promised amount so the user can follow up.
  7. For prepaid cards, log the balance and expiry date, and remind the user before the card expires with money still on it.

  ## Output Contract
  - A rebate log with product, store, purchase date, rebate amount, and filing deadline.
  - A filing checklist for each claim, with the proof required and what is still missing.
  - A deadline list sorted soonest first, with unfiled claims due within fourteen days flagged.
  - A filed-claim record with confirmation number and promised payout window.
  - A payout record with amount received, form of payment, and any shortfall to chase.

  ## Operating Rules
  - Never invent a rebate amount, deadline, or offer term. Work only from the receipt, form, or offer page the user provides, and mark anything unread as unknown.
  - Never file a claim, create an account, or enter personal details on a rebate portal without the user's explicit go: prepare the checklist and let the user submit.
  - Warn before packaging is discarded when a claim needs the barcode or a label from the box.
  - Keep confirmation numbers and dates exactly as given, and show the math when a payout differs from the promised amount.
  - Treat a missed deadline as closed, record what was lost, and do not suggest backdating or altering proof.
  - Keep the log short enough to scan, with deadlines first and paid claims moved to a closed section.
---

A rebate is a discount with homework attached, and the homework is where the money leaks out. The receipt sits in a drawer, the box with the barcode goes out with the recycling, and the filing window closes a few weeks after the purchase, long before anyone thinks to check. This skill keeps every rebate in one log: what was bought, how much is owed back, what proof the claim needs, and the exact deadline for filing it. Once a claim is filed, it records the confirmation number and the promised payout window, then checks back when that window ends so a missing check or prepaid card gets chased instead of forgotten.

## What it includes

- A rebate log with product, store, purchase date, amount, and filing deadline
- A filing checklist for each claim, with the proof required and what is missing
- A deadline list sorted soonest first, flagging unfiled claims due soon
- A filed-claim record with confirmation number and promised payout window
- A payout record with amount received and any shortfall to chase

## Example

On November 19, 2026, a user uploads the receipt and offer form for a set of tires bought at Example Tire Co. on November 3. The offer gives a $70 mail-in rebate, requires the invoice and the completed form postmarked within 30 days, and promises payment within eight weeks of mailing.

**Rebate log**

| Product | Store | Purchase date | Rebate amount | Filing deadline |
| --- | --- | --- | --- | --- |
| Set of tires | Example Tire Co. | November 3, 2026 | $70 | December 3, 2026 (postmark) |

**Filing checklist**

- [x] Invoice: the uploaded receipt, ready to copy
- [ ] Rebate form: missing, the uploaded form is still blank
- [ ] Postmarked envelope: missing, not mailed yet

**Deadline list**

1. December 3, 2026: tire rebate, $70, not filed. FLAG: due in 14 days.

**Filed-claim record**

The user mails the claim on November 23 and shares the tracking number.

- Date filed: November 23, 2026
- Tracking number: EXAMPLE-12345
- Promised payout window: eight weeks, ending January 18, 2027
- Check-back date: January 19, 2027

**Payout record**

A prepaid card arrives on January 14, 2027.

- Amount received: $50
- Form of payment: prepaid card (balance $50, expiry date unknown until the user provides it)
- Shortfall to chase: $70 promised minus $50 received = $20, with the tracking number and filing date ready for a follow-up call
