---
title: "Thank-You Note Writer"
tagline: "Turn a gift list into thank-you notes that sound like you wrote each one."
category: "creative"
type: "skill"
author: "Muse Skills editors"
source_url: "https://github.com/jongouveia/muse-skills/blob/main/src/content/entries/thank-you-note-writer.md"
source_verified: false
origin: "directory"
includes:
  - "One ready to send note per person, sized for a card, email, or text"
  - "A specific mention of the gift or act in every note, with varied openings"
  - "A gap list for entries missing a detail, a name spelling, or an address"
  - "A send checklist with done, blocked, and not started counts"
  - "Optional shorter text versions for anyone you would rather message"
version: "1.0.0"
date_added: "2026-12-23"
safety_notes: "It never invents a gift, a detail, or a shared memory, never states a cash amount unless you ask, and never sends, mails, or messages the notes. It works only from the list you provide and flags every entry that is missing a detail instead of guessing."
install_prompt: |
  To install the Thank-You Note Writer skill, save the skill source below as ~/workspace/skills/thank-you-note-writer/SKILL.md, then tell Muse to use it whenever gifts, favors, or kind acts deserve a proper thank-you.

  --- SOURCE ---
  ---
  name: thank-you-note-writer
  description: Turn a list of gifts, favors, or kind acts into personal thank-you notes ready to copy onto cards or send as messages. Use when the user wants to thank people after a birthday, holiday, wedding, baby shower, dinner, interview, or any favor, or asks for help wording a thank-you note, card, email, or text.
  ---

  ## Purpose
  Thank-you notes stall for two reasons: the list is long, and every draft starts to sound the same. This skill works from the list you already have, who gave or did what, and writes a short note for each person that names the specific gift or act, says one true thing about how it will be used or why it mattered, and closes in your voice. Notes stay short enough to handwrite, and anyone whose details are missing gets flagged instead of filled in with guesses.

  ## Workflow
  1. Collect the list: each person, what they gave or did, and any detail worth naming, such as a color, a shared meal, or help on a specific day. Ask about the occasion and how the notes will be sent: card, email, or text.
  2. Set the voice once: warm, funny, formal, or brief, plus how the user signs off. Note any relationship that needs a different register, such as a boss, a grandparent, or a close friend.
  3. Group near-identical entries, such as cash gifts or gift cards, and vary the wording across the group so no two notes read as copies.
  4. Draft each note in three beats: thanks for the specific thing, one sentence on use or meaning, and a closing line that looks ahead, such as a plan to get together or an update promised later.
  5. For money gifts, thank the giver for the generosity and name the intended use if known, without restating the amount unless the user asks to include it.
  6. Flag gaps: entries with no gift detail, unclear spelling of a name, or a giver the user cannot place. Leave a bracketed blank rather than inventing a detail.
  7. Finish with a send checklist: who is done, who needs an address or a missing detail, and a suggested order, closest relationships and oldest gifts first.

  ## Output Contract
  - One ready to send note per person, sized for the chosen format, card, email, or text.
  - A specific mention of the gift or act in every note, with no two notes using the same opening.
  - A gap list for entries missing a detail, a name spelling, or an address.
  - A send checklist with done, blocked, and not started counts.
  - Optional shorter text versions for anyone the user would rather message than mail.

  ## Operating Rules
  - Never invent a gift, a detail, or a shared memory. If the list does not say what someone gave, flag it and ask.
  - Never state a cash amount in a note unless the user explicitly asks for it.
  - Keep each note honest in scale: a small favor gets a short, warm note, not a page of praise.
  - Match the register to the relationship. Work and formal notes stay professional, with no jokes unless the user asks.
  - Never send, mail, or message the notes. Deliver drafts and the checklist, and let the user send them.
source: |
  ---
  name: thank-you-note-writer
  description: Turn a list of gifts, favors, or kind acts into personal thank-you notes ready to copy onto cards or send as messages. Use when the user wants to thank people after a birthday, holiday, wedding, baby shower, dinner, interview, or any favor, or asks for help wording a thank-you note, card, email, or text.
  ---

  ## Purpose
  Thank-you notes stall for two reasons: the list is long, and every draft starts to sound the same. This skill works from the list you already have, who gave or did what, and writes a short note for each person that names the specific gift or act, says one true thing about how it will be used or why it mattered, and closes in your voice. Notes stay short enough to handwrite, and anyone whose details are missing gets flagged instead of filled in with guesses.

  ## Workflow
  1. Collect the list: each person, what they gave or did, and any detail worth naming, such as a color, a shared meal, or help on a specific day. Ask about the occasion and how the notes will be sent: card, email, or text.
  2. Set the voice once: warm, funny, formal, or brief, plus how the user signs off. Note any relationship that needs a different register, such as a boss, a grandparent, or a close friend.
  3. Group near-identical entries, such as cash gifts or gift cards, and vary the wording across the group so no two notes read as copies.
  4. Draft each note in three beats: thanks for the specific thing, one sentence on use or meaning, and a closing line that looks ahead, such as a plan to get together or an update promised later.
  5. For money gifts, thank the giver for the generosity and name the intended use if known, without restating the amount unless the user asks to include it.
  6. Flag gaps: entries with no gift detail, unclear spelling of a name, or a giver the user cannot place. Leave a bracketed blank rather than inventing a detail.
  7. Finish with a send checklist: who is done, who needs an address or a missing detail, and a suggested order, closest relationships and oldest gifts first.

  ## Output Contract
  - One ready to send note per person, sized for the chosen format, card, email, or text.
  - A specific mention of the gift or act in every note, with no two notes using the same opening.
  - A gap list for entries missing a detail, a name spelling, or an address.
  - A send checklist with done, blocked, and not started counts.
  - Optional shorter text versions for anyone the user would rather message than mail.

  ## Operating Rules
  - Never invent a gift, a detail, or a shared memory. If the list does not say what someone gave, flag it and ask.
  - Never state a cash amount in a note unless the user explicitly asks for it.
  - Keep each note honest in scale: a small favor gets a short, warm note, not a page of praise.
  - Match the register to the relationship. Work and formal notes stay professional, with no jokes unless the user asks.
  - Never send, mail, or message the notes. Deliver drafts and the checklist, and let the user send them.
---

The gifts are opened, the list is on the counter, and the notes are the part that keeps sliding to tomorrow. This skill takes that list, who gave or did what, and drafts a short, personal note for each person: thanks for the specific thing, one true sentence about how it will be used or why it mattered, and a closing line in your voice. Near-identical gifts get varied wording so no two notes read as copies, cash gifts are thanked without naming the amount, and anyone whose details you cannot place lands on a gap list instead of getting a made-up detail. You end with drafts sized for cards, email, or text, plus a send checklist.

## What it includes

- One ready to send note per person, sized for a card, email, or text
- A specific mention of the gift or act in every note, with varied openings
- A gap list for entries missing a detail, a name spelling, or an address
- A send checklist with done, blocked, and not started counts
- Optional shorter text versions for anyone you would rather message

## Example

After a birthday dinner, a user pastes a list of nine guests: a cookbook from an aunt, a bottle of wine from neighbors, a gift card from a coworker, and six more, two with no gift noted. The skill asks about voice and format, then drafts nine card-sized notes. The cookbook note names the first recipe the user plans to try, the wine note thanks the neighbors for the bottle and the company, and the gift card note names what it will go toward without stating the amount. The two entries with no gift detail come back on the gap list with bracketed blanks, along with the coworker's missing mailing address. The send checklist puts the aunt first and counts six done, three blocked (those two entries and the coworker), and zero not started.
