---
title: "Incident Postmortem Writer"
tagline: "Turns incident notes into a blameless postmortem with timeline and action items."
category: "dev"
type: "skill"
author: "Muse Skills editors"
source_url: "https://github.com/jongouveia/muse-skills/blob/main/src/content/entries/incident-postmortem-writer.md"
source_verified: false
origin: "directory"
includes:
  - "A one-paragraph summary of what happened, how long it lasted, and who was affected"
  - "A timestamped timeline from detection to resolution, with estimated times marked"
  - "An impact section in user terms, with duration, scope, and unknowns stated"
  - "A root cause section that separates trigger, contributing factors, and detection gaps"
  - "An action item list with one owner, a due date, and done criteria per item"
version: "1.0.0"
date_added: "2026-12-12"
safety_notes: "It never invents a timestamp, metric, cause, or owner: it works only from the notes and logs the user provides and marks gaps as unknown. It keeps the language blameless, never assigns fault to a named person, and never publishes or sends the postmortem without the user's explicit go."
install_prompt: |
  To install the Incident Postmortem Writer skill, save the skill source below as ~/workspace/skills/incident-postmortem-writer/SKILL.md, then tell Muse to use it whenever an outage or incident needs a written postmortem or review.

  --- SOURCE ---
  ---
  name: incident-postmortem-writer
  description: Turn rough incident notes, chat logs, and timestamps into a clear, blameless postmortem with a timeline, impact summary, root cause, and owned action items. Use when the user asks to write a postmortem, document an outage, summarize an incident, or prepare an incident review.
  ---

  ## Purpose
  After an outage, the facts live in chat threads, alert messages, and tired memories, and they scatter fast. This skill gathers those pieces into one postmortem that a teammate who slept through the incident can read in five minutes: what users saw, when it started and ended, what caused it, what fixed it, and what will change so it does not repeat. The tone stays blameless throughout, focused on systems and gaps rather than on who typed what.

  ## Workflow
  1. Ask for the raw material: incident notes, chat or alert logs, deploy records, and any timestamps the user has. Accept pasted text or files, and note the timezone before building the timeline.
  2. Build a timeline in order, with one line per event: detection, first response, key findings, mitigation, and resolution. Mark any time that is estimated rather than recorded.
  3. Write the impact summary in user terms: which service or feature was affected, how many users or requests were hit if that is known, and how long the impact lasted.
  4. Separate the trigger from the root cause. State what changed or failed first, then why the system allowed that to become an outage, such as a missing alert, a risky default, or an untested rollback.
  5. Record what worked during the response and what slowed it down, with specific examples from the notes rather than general praise or blame.
  6. Turn each lesson into an action item with one owner, a due date, and a way to tell when it is done. Flag action items with no owner as unassigned instead of inventing a name.
  7. Draft the postmortem in the structure below, then list open questions for anything the notes do not answer, so the review meeting can close them.

  ## Output Contract
  - A one-paragraph summary: what happened, how long it lasted, and who was affected.
  - A timeline with timestamps, timezone stated, and estimated times marked.
  - An impact section in user terms, with duration and scope, unknowns marked as unknown.
  - A root cause section that separates trigger, contributing factors, and detection gaps.
  - A response review: what helped, what hindered, with examples from the notes.
  - An action item list with owner, due date, and done criteria for each item.
  - An open questions list for facts the source material does not settle.

  ## Operating Rules
  - Never invent a timestamp, a metric, a cause, or an owner. Work only from the notes and logs provided, and mark gaps as unknown.
  - Keep the language blameless: describe actions and system conditions, never assign fault to a named person.
  - Keep names only where the notes use them for roles such as incident lead or action owner.
  - Separate confirmed facts from working theories, and label each theory as unconfirmed until evidence settles it.
  - Do not publish, send, or file the postmortem anywhere without the user's explicit go: deliver the draft and let the user share it.
  - Keep the draft short enough to read in one sitting, with detail pushed into the timeline and action list.
source: |
  ---
  name: incident-postmortem-writer
  description: Turn rough incident notes, chat logs, and timestamps into a clear, blameless postmortem with a timeline, impact summary, root cause, and owned action items. Use when the user asks to write a postmortem, document an outage, summarize an incident, or prepare an incident review.
  ---

  ## Purpose
  After an outage, the facts live in chat threads, alert messages, and tired memories, and they scatter fast. This skill gathers those pieces into one postmortem that a teammate who slept through the incident can read in five minutes: what users saw, when it started and ended, what caused it, what fixed it, and what will change so it does not repeat. The tone stays blameless throughout, focused on systems and gaps rather than on who typed what.

  ## Workflow
  1. Ask for the raw material: incident notes, chat or alert logs, deploy records, and any timestamps the user has. Accept pasted text or files, and note the timezone before building the timeline.
  2. Build a timeline in order, with one line per event: detection, first response, key findings, mitigation, and resolution. Mark any time that is estimated rather than recorded.
  3. Write the impact summary in user terms: which service or feature was affected, how many users or requests were hit if that is known, and how long the impact lasted.
  4. Separate the trigger from the root cause. State what changed or failed first, then why the system allowed that to become an outage, such as a missing alert, a risky default, or an untested rollback.
  5. Record what worked during the response and what slowed it down, with specific examples from the notes rather than general praise or blame.
  6. Turn each lesson into an action item with one owner, a due date, and a way to tell when it is done. Flag action items with no owner as unassigned instead of inventing a name.
  7. Draft the postmortem in the structure below, then list open questions for anything the notes do not answer, so the review meeting can close them.

  ## Output Contract
  - A one-paragraph summary: what happened, how long it lasted, and who was affected.
  - A timeline with timestamps, timezone stated, and estimated times marked.
  - An impact section in user terms, with duration and scope, unknowns marked as unknown.
  - A root cause section that separates trigger, contributing factors, and detection gaps.
  - A response review: what helped, what hindered, with examples from the notes.
  - An action item list with owner, due date, and done criteria for each item.
  - An open questions list for facts the source material does not settle.

  ## Operating Rules
  - Never invent a timestamp, a metric, a cause, or an owner. Work only from the notes and logs provided, and mark gaps as unknown.
  - Keep the language blameless: describe actions and system conditions, never assign fault to a named person.
  - Keep names only where the notes use them for roles such as incident lead or action owner.
  - Separate confirmed facts from working theories, and label each theory as unconfirmed until evidence settles it.
  - Do not publish, send, or file the postmortem anywhere without the user's explicit go: deliver the draft and let the user share it.
  - Keep the draft short enough to read in one sitting, with detail pushed into the timeline and action list.
---

When an outage ends, the story of what happened is scattered across chat threads, alert messages, and the memory of whoever was awake at 3 a.m. A week later, nobody can say exactly when users first felt it, what fixed it, or which follow-up tasks were promised in the moment. This skill pulls those pieces together into one postmortem: a short summary, a timestamped timeline, the impact in user terms, and a root cause section that separates the trigger from the gaps that let it spread. Every lesson becomes an action item with an owner and a due date, and anything the notes cannot prove is marked unknown instead of filled in with a guess.

## What it includes

- A one-paragraph summary of what happened, how long it lasted, and who was affected
- A timestamped timeline from detection to resolution, with estimated times marked
- An impact section in user terms, with duration, scope, and unknowns stated
- A root cause section that separates trigger, contributing factors, and detection gaps
- An action item list with one owner, a due date, and done criteria per item

## Example

A user pastes the incident chat log from a checkout outage, along with the server error log and the deploy record from the night before, and says all times are Eastern Time. The skill returns this draft:

**Summary:** A config change deployed the night before caused checkouts to fail from 9:04 to 9:47 a.m. Eastern Time, a duration of 43 minutes. Shoppers trying to pay during that window were affected, and the number of failed orders is unknown.

**Timeline (Eastern Time):**
- 9:04: First checkout error appears in the server log.
- 9:12 (estimated): The team first notices failures. No alert fired, so this time is inferred from the chat.
- 9:15: The incident lead starts the response in chat.
- 9:31: The config change is identified as the likely cause.
- 9:40: Rollback starts.
- 9:47: Checkout is confirmed working.

**Impact:** Shoppers could not complete checkout for 43 minutes. The number of shoppers and orders affected is unknown.

**Root cause:**
- Trigger: the config change in the previous night's deploy.
- Contributing factor: the deploy record shows no checkout test after the change.
- Detection gap: there was no alert on the checkout error rate.

**Response review:**
- Helped: the deploy record let the team match the errors to the config change, and the rollback restored checkout.
- Hindered: without an alert, the response did not start in chat until 9:15, 11 minutes after the first error.

**Action items** (owners and due dates as agreed in the chat):

| Action | Owner | Due date | Done when |
|---|---|---|---|
| Add a checkout error-rate alert | On-call engineer | December 18 | A test error spike pages the on-call engineer |
| Add a checkout test to the deploy steps | Release owner | December 22 | A deploy stops if the test fails |
| Write down the rollback steps | Incident lead | December 29 | A second engineer completes a practice rollback from the document |

**Open questions:**
- Was the rollback script tested before the deploy?
- How many checkouts failed?
