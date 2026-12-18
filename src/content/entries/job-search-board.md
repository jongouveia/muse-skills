---
title: "Job Search Board"
tagline: "Track applications by stage, with interview dates and prep notes per company."
category: "productivity"
type: "space"
author: "Muse Skills editors"
source_url: "https://github.com/jongouveia/muse-skills/blob/main/src/content/entries/job-search-board.md"
source_verified: true
origin: "directory"
includes:
  - "Applications by stage"
  - "Interview dates"
  - "Prep notes per company"
version: "1.0.0"
date_added: "2026-12-16"
safety_notes: "The Space never applies to a job, sends a message, or contacts an employer, and shares no application detail outside the Space."
install_prompt: |
  Build a Space named "Job Search Board". Its full spec is below. Build the sections, fields, and views the spec names. Ask me before you connect any app. Confirm when the Space is in my sidebar.

  --- SOURCE ---
  # Job Search Board
  ## Purpose
  Keep a job search in one view: every application by stage, the interview dates ahead, and prep notes per company, so nothing stalls or slips.
  ## Layout
  - Stage board: columns for saved, applied, screening, interviewing, offer, and closed, with one card per application.
  - Each application holds: company, role, posting link, date applied, stage, contact name, salary note, and a notes field.
  - Interviews list: upcoming interviews sorted by date, each with company, role, date, time, format, and who it is with.
  - Prep notes: per company, likely interview questions, talking points, questions to ask, and follow-up dates.
  - Follow-ups view: applications with no movement in seven days or more, flagged until touched.
  - Add and edit forms for applications, interviews, and prep notes.
  - Counts row: how many applications sit in each stage, and how many interviews fall this week.
  ## Updates
  None. Manual edits only.
  ## Connections
  None.
  ## Rules
  - Never applies to a job or submits anything on the user's behalf.
  - Never sends a message or email to an employer or contact.
  - Never deletes an application unless the user asks; closed roles stay on the board.
  - Keeps applications and notes inside the Space; nothing is posted or shared.
source: |
  # Job Search Board
  ## Purpose
  Keep a job search in one view: every application by stage, the interview dates ahead, and prep notes per company, so nothing stalls or slips.
  ## Layout
  - Stage board: columns for saved, applied, screening, interviewing, offer, and closed, with one card per application.
  - Each application holds: company, role, posting link, date applied, stage, contact name, salary note, and a notes field.
  - Interviews list: upcoming interviews sorted by date, each with company, role, date, time, format, and who it is with.
  - Prep notes: per company, likely interview questions, talking points, questions to ask, and follow-up dates.
  - Follow-ups view: applications with no movement in seven days or more, flagged until touched.
  - Add and edit forms for applications, interviews, and prep notes.
  - Counts row: how many applications sit in each stage, and how many interviews fall this week.
  ## Updates
  None. Manual edits only.
  ## Connections
  None.
  ## Rules
  - Never applies to a job or submits anything on the user's behalf.
  - Never sends a message or email to an employer or contact.
  - Never deletes an application unless the user asks; closed roles stay on the board.
  - Keeps applications and notes inside the Space; nothing is posted or shared.
---

This Space keeps your job search and your interview questions in one board in Muse: every application sorted by stage in your sidebar, the interviews coming up, and prep notes for each company. Instead of a spreadsheet, a notes app, and a memory of who replied when, the whole search reads in one look.

You add a role when you save or apply to it, then move its card as things progress: screening, interviewing, offer, or closed. Each company holds its posting link, contact, salary note, and prep notes, including likely questions and the ones you want to ask. The interviews list keeps the next dates in order, and any application quiet for a week or more is flagged for a follow-up. The Space stays current through your own edits and never applies or writes to anyone itself.

It pairs with the interview-question-prep skill, which drafts likely questions and answers for a role in chat, and the resume-tailor skill, which adjusts a resume for a specific posting before you apply.

## What it includes

- Stage board from saved to offer, with one card per application
- Interviews list sorted by date, with format and who each round is with
- Prep notes per company, plus a follow-ups view for quiet applications

## Example

The board holds nine applications: two saved, four applied, two in screening, and one interviewing on Thursday at 10 in the morning. That company's prep notes list six likely questions and three to ask back, and two older applications are flagged as quiet, ready for a short follow-up note.
