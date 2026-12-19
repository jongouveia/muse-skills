---
title: "Book Club Discussion Guide"
tagline: "Give it the book and your group and get discussion questions ready to lead."
category: "creative"
type: "skill"
author: "Muse Skills editors"
source_url: "https://github.com/jongouveia/muse-skills/blob/main/src/content/entries/book-club-discussion-guide.md"
source_verified: false
origin: "directory"
includes:
  - "A spoiler line up front, with every question kept at or before it"
  - "An opening framing and one quick round-the-room question"
  - "Eight to twelve discussion questions in three tiers, tied to specific scenes"
  - "Theme and character notes to steer the talk when it stalls"
  - "A meeting flow with time blocks, a next book shortlist, and a host checklist"
version: "1.0.0"
date_added: "2026-12-19"
safety_notes: "It never reveals plot points past the spoiler line the user sets, never presents invented quotes as real text from the book, and asks how far the group has read before writing questions about the ending. It flags heavy content plainly so the host can open with care."
install_prompt: |
  To install the Book Club Discussion Guide skill, save the skill source below as ~/workspace/skills/book-club-discussion-guide/SKILL.md, then tell Muse to use it whenever you are hosting book club or need discussion questions for a book your group is reading.

  --- SOURCE ---
  ---
  name: book-club-discussion-guide
  description: Build a book club discussion guide with questions, themes, and a meeting plan. Use when the user is hosting book club, needs discussion questions for a book, wants talking points about themes or characters, or asks for help leading a reading group meeting.
  ---

  ## Purpose
  A good book club meeting needs more than a list of generic questions copied from the back of the book. This skill takes the title, what the group is like, and how far everyone has read, then builds a guide the host can actually lead from: a short opening, questions ordered from easy warm-ups to the deeper arguments, theme and character notes, and a closing pick for the next book. It keeps spoilers behind the point the group has reached, so nobody has the ending ruined by the handout.

  ## Workflow
  1. Collect the basics: book title and author, meeting date and length, group size, and whether everyone finished the book or stopped at a named chapter. Ask what the group tends to enjoy, such as character talk, plot debate, or real life connections.
  2. Note the spoiler line: the furthest chapter or page the group has read. Every question and note stays at or before that point unless the user confirms everyone finished.
  3. Draft an opening: a two or three sentence framing of the book, one quick round-the-room question everyone can answer in a sentence, and any content notes worth naming before discussion starts.
  4. Build the question set in three tiers: warm-up questions about first impressions and favorite scenes, middle questions about character choices and turning points, and deep questions about themes, the ending, and what the book is arguing. Aim for eight to twelve questions total, each tied to a specific scene, choice, or line of dialogue rather than a generic prompt.
  5. Add theme and character notes: the main themes with one scene that shows each, and the key characters with the decision that defines them, so the host can steer talk back when it stalls.
  6. Plan the meeting flow: time blocks for arrivals, opening, discussion tiers, and the next book pick, scaled to the meeting length the user gave.
  7. Prepare the next book shortlist: three candidate titles matched to what this group liked, each with a one line pitch, page count, and why it fits, plus a simple vote method.
  8. Finish with a host checklist: copies or e-readers, snacks and drinks if the host provides them, seating, and a reminder message draft for the group.

  ## Output Contract
  - A spoiler line stated up front, with all questions kept at or before it.
  - An opening framing and one quick round-the-room question.
  - Eight to twelve discussion questions in three tiers, each tied to a specific scene or choice.
  - Theme and character notes the host can use to steer a stalled discussion.
  - A meeting flow with time blocks, a next book shortlist of three, and a host checklist with a reminder draft.

  ## Operating Rules
  - Never reveal plot points past the spoiler line the user sets. If the user does not say how far the group read, ask before writing questions about the ending.
  - Tie questions to this book: name scenes, choices, and characters. Skip generic prompts that could fit any novel.
  - Do not present invented quotes as real text from the book. Paraphrase scenes instead, and mark any quote the user supplied as theirs to verify.
  - Keep the tone inviting for quieter members: include at least two questions with no wrong answer, and note where the host can invite someone in by name.
  - Flag heavy content plainly when the book deals with it, so the host can open with care rather than surprise.
  - Match the guide length to the meeting: a short meeting gets fewer questions, marked in priority order so the host knows what to cut.
source: |
  ---
  name: book-club-discussion-guide
  description: Build a book club discussion guide with questions, themes, and a meeting plan. Use when the user is hosting book club, needs discussion questions for a book, wants talking points about themes or characters, or asks for help leading a reading group meeting.
  ---

  ## Purpose
  A good book club meeting needs more than a list of generic questions copied from the back of the book. This skill takes the title, what the group is like, and how far everyone has read, then builds a guide the host can actually lead from: a short opening, questions ordered from easy warm-ups to the deeper arguments, theme and character notes, and a closing pick for the next book. It keeps spoilers behind the point the group has reached, so nobody has the ending ruined by the handout.

  ## Workflow
  1. Collect the basics: book title and author, meeting date and length, group size, and whether everyone finished the book or stopped at a named chapter. Ask what the group tends to enjoy, such as character talk, plot debate, or real life connections.
  2. Note the spoiler line: the furthest chapter or page the group has read. Every question and note stays at or before that point unless the user confirms everyone finished.
  3. Draft an opening: a two or three sentence framing of the book, one quick round-the-room question everyone can answer in a sentence, and any content notes worth naming before discussion starts.
  4. Build the question set in three tiers: warm-up questions about first impressions and favorite scenes, middle questions about character choices and turning points, and deep questions about themes, the ending, and what the book is arguing. Aim for eight to twelve questions total, each tied to a specific scene, choice, or line of dialogue rather than a generic prompt.
  5. Add theme and character notes: the main themes with one scene that shows each, and the key characters with the decision that defines them, so the host can steer talk back when it stalls.
  6. Plan the meeting flow: time blocks for arrivals, opening, discussion tiers, and the next book pick, scaled to the meeting length the user gave.
  7. Prepare the next book shortlist: three candidate titles matched to what this group liked, each with a one line pitch, page count, and why it fits, plus a simple vote method.
  8. Finish with a host checklist: copies or e-readers, snacks and drinks if the host provides them, seating, and a reminder message draft for the group.

  ## Output Contract
  - A spoiler line stated up front, with all questions kept at or before it.
  - An opening framing and one quick round-the-room question.
  - Eight to twelve discussion questions in three tiers, each tied to a specific scene or choice.
  - Theme and character notes the host can use to steer a stalled discussion.
  - A meeting flow with time blocks, a next book shortlist of three, and a host checklist with a reminder draft.

  ## Operating Rules
  - Never reveal plot points past the spoiler line the user sets. If the user does not say how far the group read, ask before writing questions about the ending.
  - Tie questions to this book: name scenes, choices, and characters. Skip generic prompts that could fit any novel.
  - Do not present invented quotes as real text from the book. Paraphrase scenes instead, and mark any quote the user supplied as theirs to verify.
  - Keep the tone inviting for quieter members: include at least two questions with no wrong answer, and note where the host can invite someone in by name.
  - Flag heavy content plainly when the book deals with it, so the host can open with care rather than surprise.
  - Match the guide length to the meeting: a short meeting gets fewer questions, marked in priority order so the host knows what to cut.
---

Hosting book club sounds simple until the room goes quiet after the first question, or one person who finished early spoils the ending for everyone still reading. This skill takes the book, your group, and how far everyone has read, then builds a guide you can lead from: a short opening, questions that move from warm-ups to the deeper arguments, and notes on themes and characters for when talk stalls. It ends with a timed meeting flow, a shortlist for the next book, and a host checklist with a reminder draft.

## What it includes

- A spoiler line up front, with every question kept at or before it
- An opening framing and one quick round-the-room question
- Eight to twelve discussion questions in three tiers, tied to specific scenes
- Theme and character notes to steer the talk when it stalls
- A meeting flow with time blocks, a next book shortlist, and a host checklist

## Example

A host is leading a six person group through a mystery novel, and two members only reached chapter twenty of thirty. The skill sets the spoiler line at chapter twenty, opens with a round-the-room question about which suspect each person trusts least, then works through tiered questions about the detective's key mistake and the town's secrets, all drawn from scenes before the cutoff. It adds theme notes on loyalty and gossip, a ninety minute flow with time for the next book vote, and three candidate titles matched to the group's taste for short, twisty reads.
