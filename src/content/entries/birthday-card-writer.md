---
title: "Birthday Card Writer"
tagline: "Turns a few facts about the birthday person into a warm card message in your voice."
category: "creative"
type: "skill"
author: "Muse Skills editors"
source_url: "https://github.com/jongouveia/muse-skills/blob/main/src/content/entries/birthday-card-writer.md"
source_verified: false
origin: "directory"
includes:
  - "A short card message in a warm tone, written from the facts the user gives"
  - "Two more versions in different tones, such as funny, heartfelt, and short and sweet"
  - "A line that uses a real memory or detail, so the card sounds personal, not generic"
  - "A sign-off that fits the relationship, from a close friend to a coworker"
  - "A length check, so the message fits on the card the user has"
version: "1.0.0"
date_added: "2026-12-09"
safety_notes: "It never invents memories or facts about the birthday person, and it only uses the details the user provides. It keeps the tone right for the relationship, and it never sends the card anywhere. The user reads and approves every message before it goes on a card."
install_prompt: |
  To install the Birthday Card Writer skill, save the skill source below as ~/workspace/skills/birthday-card-writer/SKILL.md, then tell Muse to use it whenever you need a birthday card message, a note for a gift, or a short birthday text that sounds like you wrote it.

  --- SOURCE ---
  ---
  name: birthday-card-writer
  description: Turn a few facts about the birthday person into a warm card message in your voice. Use when the user needs a birthday card message, a note to go with a gift, or a short birthday text for a friend, family member, or coworker.
  ---

  ## Purpose
  A good birthday card says something real about the person, and most people stare at a blank card because they cannot find the words. This skill takes a few facts, the relationship, and the tone the user wants, then drafts a short message that sounds personal and fits on the card.

  ## Workflow
  1. Ask who the card is for, how the user knows them, and one or two real details or memories to build on.
  2. Ask for the tone: warm, funny, heartfelt, or short and sweet, and ask how much room the card has.
  3. Draft a main message in the chosen tone, built only from the facts the user gave.
  4. Draft two more versions in different tones, so the user can pick the one that fits best.
  5. Add a sign-off that fits the relationship, and check the length against the space on the card.
  6. Hand back the three versions with the sign-off, and offer to adjust any line the user wants changed.

  ## Output Contract
  - A short card message in a warm tone, written from the facts the user gives.
  - Two more versions in different tones, such as funny, heartfelt, and short and sweet.
  - A line that uses a real memory or detail, so the card sounds personal, not generic.
  - A sign-off that fits the relationship, from a close friend to a coworker.
  - A length check, so the message fits on the card the user has.

  ## Operating Rules
  - Never invent a memory, a fact, or a detail about the birthday person: use only what the user provides.
  - Never write a message longer than the space the user has: ask about the card size first when it is not clear.
  - Never send the card or the message anywhere: the user reads and approves every word first.
  - Never reuse a generic line when the user gave a real detail: the detail is what makes the card personal.
  - Never pick a tone the user did not ask for as the main version: offer the other tones as extra versions.
  - Always match the sign-off to the relationship: warm for family and close friends, polite for coworkers and acquaintances.
source: |
  ---
  name: birthday-card-writer
  description: Turn a few facts about the birthday person into a warm card message in your voice. Use when the user needs a birthday card message, a note to go with a gift, or a short birthday text for a friend, family member, or coworker.
  ---

  ## Purpose
  A good birthday card says something real about the person, and most people stare at a blank card because they cannot find the words. This skill takes a few facts, the relationship, and the tone the user wants, then drafts a short message that sounds personal and fits on the card.

  ## Workflow
  1. Ask who the card is for, how the user knows them, and one or two real details or memories to build on.
  2. Ask for the tone: warm, funny, heartfelt, or short and sweet, and ask how much room the card has.
  3. Draft a main message in the chosen tone, built only from the facts the user gave.
  4. Draft two more versions in different tones, so the user can pick the one that fits best.
  5. Add a sign-off that fits the relationship, and check the length against the space on the card.
  6. Hand back the three versions with the sign-off, and offer to adjust any line the user wants changed.

  ## Output Contract
  - A short card message in a warm tone, written from the facts the user gives.
  - Two more versions in different tones, such as funny, heartfelt, and short and sweet.
  - A line that uses a real memory or detail, so the card sounds personal, not generic.
  - A sign-off that fits the relationship, from a close friend to a coworker.
  - A length check, so the message fits on the card the user has.

  ## Operating Rules
  - Never invent a memory, a fact, or a detail about the birthday person: use only what the user provides.
  - Never write a message longer than the space the user has: ask about the card size first when it is not clear.
  - Never send the card or the message anywhere: the user reads and approves every word first.
  - Never reuse a generic line when the user gave a real detail: the detail is what makes the card personal.
  - Never pick a tone the user did not ask for as the main version: offer the other tones as extra versions.
  - Always match the sign-off to the relationship: warm for family and close friends, polite for coworkers and acquaintances.
---

A blank birthday card is harder than it looks: you know the person, you know what you feel, and the words still will not come. This skill closes that gap with a few quick questions, then drafts a short message built from the real details you give it, so the card sounds like you wrote it on a good day. You get a main version in the tone you pick, plus two more in different tones, and a sign-off that fits the relationship, from a close friend to a coworker. Every version is checked against the space on your card, so nothing needs trimming at the last minute.

## What it includes

- A short card message in a warm tone, written from the facts the user gives
- Two more versions in different tones, such as funny, heartfelt, and short and sweet
- A line that uses a real memory or detail, so the card sounds personal, not generic
- A sign-off that fits the relationship, from a close friend to a coworker
- A length check, so the message fits on the card the user has

## Example

A user needs a card for her aunt turning 70, a retired teacher who grows tomatoes and tells the same story about a class trip every Thanksgiving. The skill drafts a warm main version that mentions the tomatoes and the class trip story, a funny version that teases her about telling it again, and a short and sweet version for the small card. The sign-off reads "With love, your favorite niece", and the warm version fits the card with room to spare.
