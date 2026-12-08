---
title: "Password Audit"
tagline: "Audits your saved logins for reused and weak passwords, and lists what to fix first."
category: "productivity"
type: "skill"
author: "Muse Skills editors"
source_url: "https://github.com/jongouveia/muse-skills/blob/main/src/content/entries/password-audit.md"
source_verified: false
origin: "directory"
includes:
  - "A reuse list showing every password used on more than one site, with the accounts it touches"
  - "A weak-password list with the reason each one is weak, such as too short or built from a common word"
  - "An old-password flag for logins that have not changed in years, starting with the important accounts"
  - "A two-factor check that names the important accounts still missing it"
  - "A fix list ordered by risk, with one action per account, email and money accounts first"
version: "1.0.0"
date_added: "2026-12-08"
safety_notes: "It never asks the user to paste a password into chat, and it never stores, shares, or changes any password. It works from the list of accounts the user provides, flags the risky ones, and leaves every password change to the user in their own password manager. It never claims an account is safe, only that no problem was found in the checks it ran."
install_prompt: |
  To install the Password Audit skill, save the skill source below as ~/workspace/skills/password-audit/SKILL.md, then tell Muse to use it whenever you want to check your saved logins, clean up reused or weak passwords, or see which important accounts still need two-factor authentication.

  --- SOURCE ---
  ---
  name: password-audit
  description: Audit your saved logins for reused, weak, and old passwords, and list what to fix first. Use when the user wants to check password safety, clean up a password manager, or see which important accounts still need two-factor authentication.
  ---

  ## Purpose
  Most accounts are only as safe as the password guarding them, and a reused password turns one leak into many open doors. This skill reviews the logins the user already keeps in a password manager or browser, flags reused, weak, and old passwords, and returns a fix list ordered by risk, starting with email, banking, and other accounts that guard the rest.

  ## Workflow
  1. Ask the user to run the password check built into their password manager or browser, then share its findings with every password left out: the site names, which sites share a password, which are flagged as weak and why, and the date each password was last changed. Ask which accounts matter most to them, and which of those have two-factor authentication on or offer it.
  2. Check for reuse: group the sites that the password check reports as sharing a password, and label each group without naming the password.
  3. Check for weakness: take each login flagged as weak and record the reason, such as short, made only of common words or dates, or built from a predictable pattern. If the check gives no reason, ask the user which of these applies without seeing the password, or mark the reason as unknown.
  4. Check the age of each password and flag the ones that have not changed in years, especially on important accounts.
  5. Note which important accounts lack two-factor authentication, and which ones offer it.
  6. Hand back a fix list ordered by risk, with one action per account, starting with the email account and any money account.

  ## Output Contract
  - A reuse list showing every password used on more than one site, with the accounts it touches.
  - A weak-password list with the reason each one is weak, such as too short or built from a common word.
  - An old-password flag for logins that have not changed in years, starting with the important accounts.
  - A two-factor check that names the important accounts still missing it.
  - A fix list ordered by risk, with one action per account, email and money accounts first.

  ## Operating Rules
  - Never ask the user to paste a password into chat, and never store, share, or repeat any password.
  - Never change a password or turn on two-factor authentication: present the fix list and leave every change to the user.
  - Never invent a login or a password age. If the list lacks a date, mark the age as unknown.
  - Never claim an account is safe: say only that no problem was found in the checks run.
  - Never treat a long password as strong when it repeats across sites: reuse outranks length in the fix order.
  - Always put the email account first, since it can reset the passwords of the other accounts.
source: |
  ---
  name: password-audit
  description: Audit your saved logins for reused, weak, and old passwords, and list what to fix first. Use when the user wants to check password safety, clean up a password manager, or see which important accounts still need two-factor authentication.
  ---

  ## Purpose
  Most accounts are only as safe as the password guarding them, and a reused password turns one leak into many open doors. This skill reviews the logins the user already keeps in a password manager or browser, flags reused, weak, and old passwords, and returns a fix list ordered by risk, starting with email, banking, and other accounts that guard the rest.

  ## Workflow
  1. Ask the user to run the password check built into their password manager or browser, then share its findings with every password left out: the site names, which sites share a password, which are flagged as weak and why, and the date each password was last changed. Ask which accounts matter most to them, and which of those have two-factor authentication on or offer it.
  2. Check for reuse: group the sites that the password check reports as sharing a password, and label each group without naming the password.
  3. Check for weakness: take each login flagged as weak and record the reason, such as short, made only of common words or dates, or built from a predictable pattern. If the check gives no reason, ask the user which of these applies without seeing the password, or mark the reason as unknown.
  4. Check the age of each password and flag the ones that have not changed in years, especially on important accounts.
  5. Note which important accounts lack two-factor authentication, and which ones offer it.
  6. Hand back a fix list ordered by risk, with one action per account, starting with the email account and any money account.

  ## Output Contract
  - A reuse list showing every password used on more than one site, with the accounts it touches.
  - A weak-password list with the reason each one is weak, such as too short or built from a common word.
  - An old-password flag for logins that have not changed in years, starting with the important accounts.
  - A two-factor check that names the important accounts still missing it.
  - A fix list ordered by risk, with one action per account, email and money accounts first.

  ## Operating Rules
  - Never ask the user to paste a password into chat, and never store, share, or repeat any password.
  - Never change a password or turn on two-factor authentication: present the fix list and leave every change to the user.
  - Never invent a login or a password age. If the list lacks a date, mark the age as unknown.
  - Never claim an account is safe: say only that no problem was found in the checks run.
  - Never treat a long password as strong when it repeats across sites: reuse outranks length in the fix order.
  - Always put the email account first, since it can reset the passwords of the other accounts.
---

Most people collect hundreds of saved logins over the years, and a few bad habits hide in the pile: the same password on a dozen sites, a short password from an old signup, or an important account with no second factor. This skill reviews the logins already kept in a password manager or browser and pulls out the risky ones, then orders the fixes by what matters most. Email and money accounts come first, since they guard the rest, and every fix is one clear action per account, so the cleanup takes an evening instead of a weekend.

## What it includes

- A reuse list showing every password used on more than one site, with the accounts it touches
- A weak-password list with the reason each one is weak, such as too short or built from a common word
- An old-password flag for logins that have not changed in years, starting with the important accounts
- A two-factor check that names the important accounts still missing it
- A fix list ordered by risk, with one action per account, email and money accounts first

## Example

A user runs their password manager's built-in check on 140 saved logins and shares the findings with every password left out. They name email, bank, and cloud storage as the important accounts.

**Reuse list**
- Reused password 1: email, shopping site
- Reused password 2: forum, recipe site, newsletter

**Weak-password list**
- Photo printing site: too short
- Streaming service: built from a common word

**Old-password flag**
- Email: last changed March 2018
- Forum: last changed June 2019

**Two-factor check**
- Bank: offers it, not turned on
- Cloud storage: offers it, not turned on

**Fix list**
1. Email: set a new, unique password.
2. Bank: turn on two-factor authentication.
3. Cloud storage: turn on two-factor authentication.
4. Shopping site: set a new, unique password.
5. Forum: set a new, unique password.
6. Recipe site: set a new, unique password.
7. Newsletter: set a new, unique password.
8. Photo printing site: set a longer, unique password.
9. Streaming service: set a unique password that is not built from a common word.

No problem was found for the other 131 logins in the checks run.
