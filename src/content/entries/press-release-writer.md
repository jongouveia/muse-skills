---
title: "Press Release Writer"
tagline: "Turns your news into a press release reporters can run with."
category: "marketing"
type: "skill"
author: "Muse Skills editors"
source_url: "https://github.com/jongouveia/muse-skills/blob/main/src/content/entries/press-release-writer.md"
source_verified: false
origin: "directory"
includes:
  - "A headline and subheadline that state the news in plain words"
  - "A lead paragraph with who, what, when, where, and why it matters"
  - "A body in inverted pyramid order, strongest facts first"
  - "A quote draft in the voice of the person named, marked for approval"
  - "A boilerplate paragraph and a media contact block ready to fill in"
version: "1.0.0"
date_added: "2026-12-13"
safety_notes: "It never invents a fact, date, number, or quote: it works only from what the user provides and marks gaps to fill. Every quote is a draft for the named person to approve or rewrite, and it never sends the release to reporters or wire services without the user's explicit go."
install_prompt: |
  To install the Press Release Writer skill, save the skill source below as ~/workspace/skills/press-release-writer/SKILL.md, then tell Muse to use it whenever you have news to announce to reporters or your local paper.

  --- SOURCE ---
  ---
  name: press-release-writer
  description: Turn a product launch, opening, hire, event, or milestone into a clean press release with a headline, lead paragraph, body, quote draft, and boilerplate. Use when the user asks to write a press release, announce news to the press, draft a media announcement, or pitch a story to a reporter.
  ---

  ## Purpose
  Most announcements die in the first paragraph because the news is buried under background and buzzwords. This skill puts the news first: a headline a reporter can scan, a lead that answers who, what, when, where, and why it matters, and a body that adds detail in order of importance. It works for a shop opening, a product launch, a new hire, a fundraiser, or a milestone, and it keeps every fact tied to what the user actually provided.

  ## Workflow
  1. Ask for the raw facts: what is happening, who is involved, the date and place, and why anyone outside the business should care. Accept notes, a draft, or a few bullet points.
  2. Find the news angle. Pick the single most newsworthy fact and lead with it, moving company history and background to the end.
  3. Write the headline in plain words with the key noun and verb, then a subheadline that adds the one detail the headline could not hold.
  4. Draft the lead paragraph so it answers who, what, when, where, and why it matters in two or three sentences.
  5. Build the body in inverted pyramid order: supporting facts, numbers the user provided, event or availability details, and background last. Mark any missing fact with a bracketed placeholder instead of guessing.
  6. Draft one short quote for a named person that adds a human reason or reaction, and mark it clearly as a draft for that person to approve or rewrite.
  7. Close with a boilerplate paragraph about the organization and a media contact block with name, email, and phone placeholders.
  8. Run a final pass: cut adjectives that carry no fact, check every date and number against the source notes, and flag anything that still needs confirmation.

  ## Output Contract
  - A headline and subheadline that state the news in plain words.
  - A dateline and lead paragraph with who, what, when, where, and why it matters.
  - A body in inverted pyramid order, strongest facts first, background last.
  - A quote draft attributed to a named person, marked for approval.
  - Event, pricing, or availability details exactly as the user provided them.
  - A boilerplate paragraph and a media contact block ready to fill in.
  - A short list of placeholders and facts still to confirm before sending.

  ## Operating Rules
  - Never invent a fact, date, number, award, or customer name. Work only from what the user provides and mark gaps with placeholders.
  - Treat every quote as a draft: the named person approves, edits, or replaces it before anything goes out.
  - Keep the tone plain and factual. Cut hype words and let the specifics carry the story.
  - Write in third person, the way a newsroom would, not in marketing voice.
  - Do not send the release to reporters, wire services, or mailing lists without the user's explicit go: deliver the draft and let the user send it.
  - Keep the release to one page when possible, with detail pushed into the body paragraphs.
source: |
  ---
  name: press-release-writer
  description: Turn a product launch, opening, hire, event, or milestone into a clean press release with a headline, lead paragraph, body, quote draft, and boilerplate. Use when the user asks to write a press release, announce news to the press, draft a media announcement, or pitch a story to a reporter.
  ---

  ## Purpose
  Most announcements die in the first paragraph because the news is buried under background and buzzwords. This skill puts the news first: a headline a reporter can scan, a lead that answers who, what, when, where, and why it matters, and a body that adds detail in order of importance. It works for a shop opening, a product launch, a new hire, a fundraiser, or a milestone, and it keeps every fact tied to what the user actually provided.

  ## Workflow
  1. Ask for the raw facts: what is happening, who is involved, the date and place, and why anyone outside the business should care. Accept notes, a draft, or a few bullet points.
  2. Find the news angle. Pick the single most newsworthy fact and lead with it, moving company history and background to the end.
  3. Write the headline in plain words with the key noun and verb, then a subheadline that adds the one detail the headline could not hold.
  4. Draft the lead paragraph so it answers who, what, when, where, and why it matters in two or three sentences.
  5. Build the body in inverted pyramid order: supporting facts, numbers the user provided, event or availability details, and background last. Mark any missing fact with a bracketed placeholder instead of guessing.
  6. Draft one short quote for a named person that adds a human reason or reaction, and mark it clearly as a draft for that person to approve or rewrite.
  7. Close with a boilerplate paragraph about the organization and a media contact block with name, email, and phone placeholders.
  8. Run a final pass: cut adjectives that carry no fact, check every date and number against the source notes, and flag anything that still needs confirmation.

  ## Output Contract
  - A headline and subheadline that state the news in plain words.
  - A dateline and lead paragraph with who, what, when, where, and why it matters.
  - A body in inverted pyramid order, strongest facts first, background last.
  - A quote draft attributed to a named person, marked for approval.
  - Event, pricing, or availability details exactly as the user provided them.
  - A boilerplate paragraph and a media contact block ready to fill in.
  - A short list of placeholders and facts still to confirm before sending.

  ## Operating Rules
  - Never invent a fact, date, number, award, or customer name. Work only from what the user provides and mark gaps with placeholders.
  - Treat every quote as a draft: the named person approves, edits, or replaces it before anything goes out.
  - Keep the tone plain and factual. Cut hype words and let the specifics carry the story.
  - Write in third person, the way a newsroom would, not in marketing voice.
  - Do not send the release to reporters, wire services, or mailing lists without the user's explicit go: deliver the draft and let the user send it.
  - Keep the release to one page when possible, with detail pushed into the body paragraphs.
---

A good press release does one job: it lets a busy reporter understand the news in thirty seconds and trust every fact in it. This skill turns rough notes about a launch, an opening, a hire, or an event into that release. The headline states the news in plain words, the lead paragraph answers who, what, when, where, and why it matters, and the body adds detail in order of importance so an editor can cut from the bottom. Quotes are drafted for the named person to approve, missing facts become placeholders instead of guesses, and the boilerplate and contact block close it out ready to send.

## What it includes

- A headline and subheadline that state the news in plain words
- A lead paragraph with who, what, when, where, and why it matters
- A body in inverted pyramid order, strongest facts first
- A quote draft in the voice of the person named, marked for approval
- A boilerplate paragraph and a media contact block ready to fill in

## Example

A record shop owner pastes notes about opening a second location on March 1, with a listening room, twelve local hires, and a free opening-day concert. The skill returns this draft:

**[SHOP NAME] Opens Second Location With a Listening Room on March 1**

*The record shop will mark opening day with a free concert*

[CITY, STATE], [RELEASE DATE]: [SHOP NAME] will open its second location on March 1 at [STREET ADDRESS] in [NEIGHBORHOOD]. The new record shop will include a listening room and brings twelve local hires.

The shop will hold a free concert on opening day, March 1. Performers and start time are [PERFORMERS] and [CONCERT TIME].

"We picked [NEIGHBORHOOD] for our second shop because [OWNER'S REASON]," said [OWNER NAME], owner of [SHOP NAME]. **[DRAFT QUOTE: owner to approve or rewrite]**

**About [SHOP NAME]**

[SHOP NAME] is a record shop that opened its original location in [YEAR OPENED] at [ORIGINAL ADDRESS]. Its second location opens March 1 in [NEIGHBORHOOD].

**Media contact**

- Name: [CONTACT NAME]
- Email: [CONTACT EMAIL]
- Phone: [CONTACT PHONE]

**Placeholders and facts to confirm before sending**

- Shop name, owner name, city, state, neighborhood, and release date
- New street address, original address, and year the original shop opened
- Opening year for the March 1 date
- Concert performers and start time
- Count of twelve local hires
- Owner's reason for picking the neighborhood, and approval of the quote
- Media contact name, email, and phone
