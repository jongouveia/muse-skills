---
title: "Family Calendar"
tagline: "A shared family week view: every event, who drives, and reminders in one place."
category: "productivity"
type: "space"
author: "Muse Skills editors"
source_url: "https://github.com/jongouveia/muse-skills/blob/main/src/content/entries/family-calendar.md"
source_verified: false
origin: "directory"
includes:
  - "Week view"
  - "Driver assignments"
  - "Reminders list"
version: "1.0.0"
date_added: "2026-11-26"
safety_notes: "The Space never sends an invitation or a message, books nothing, and shares no event or family detail outside the Space."
install_prompt: |
  Build a Space named "Family Calendar". Its full spec is below. Build the sections, fields, and views the spec names. Ask me before you connect any app. Confirm when the Space is in my sidebar.

  --- SOURCE ---
  # Family Calendar
  ## Purpose
  Keep the whole family's week in one shared view: every event, who is going, who drives, and what needs a reminder, so no pickup, practice, or appointment is missed.
  ## Layout
  - Week view: seven day columns for the current week, with a way to move to the next or previous week. Each day lists its events in time order.
  - Each event holds: title, date, start time, end time, location, who is going, who drives, a reminder time, and a notes field.
  - Driver strip: under each day, the events that still need a driver are flagged until a driver is named.
  - Reminders list: every event with a reminder set, sorted by date and time, so the next few days read at a glance.
  - Add and edit forms for events, with the driver and reminder fields optional.
  ## Updates
  None. Manual edits only.
  ## Connections
  None.
  ## Rules
  - Never sends an invitation, a message, or a reminder to anyone outside the Space.
  - Never deletes an event unless the user asks.
  - Flags any event with no driver named, and never assigns a driver on its own.
source: |
  # Family Calendar
  ## Purpose
  Keep the whole family's week in one shared view: every event, who is going, who drives, and what needs a reminder, so no pickup, practice, or appointment is missed.
  ## Layout
  - Week view: seven day columns for the current week, with a way to move to the next or previous week. Each day lists its events in time order.
  - Each event holds: title, date, start time, end time, location, who is going, who drives, a reminder time, and a notes field.
  - Driver strip: under each day, the events that still need a driver are flagged until a driver is named.
  - Reminders list: every event with a reminder set, sorted by date and time, so the next few days read at a glance.
  - Add and edit forms for events, with the driver and reminder fields optional.
  ## Updates
  None. Manual edits only.
  ## Connections
  None.
  ## Rules
  - Never sends an invitation, a message, or a reminder to anyone outside the Space.
  - Never deletes an event unless the user asks.
  - Flags any event with no driver named, and never assigns a driver on its own.
---

This Space works as a family calendar widget in Muse: one shared week view in your sidebar that holds every event for the whole household, with who is going, who drives, and a reminder time on each one. Instead of scattered texts and a fridge calendar that is a week behind, the plan for the week reads in one look.

You add events as they come up: practices, games, appointments, school nights, work trips. Each event can name a driver, and any event still missing one is flagged under its day until someone is assigned, which is where most family calendar mix-ups start. The reminders list pulls every event with a reminder set into one sorted view, so tonight and tomorrow are clear without scanning all seven days. The Space stays current through your own edits, which take seconds when a plan changes.

## What it includes

- Week view with seven day columns and events in time order
- A driver field on every event, with a flag on events that still need one
- Reminders list sorted by date and time

## Example

By Sunday night the week ahead shows nine events: soccer practice Tuesday and Thursday, a dentist appointment Wednesday, and a school concert Friday. Two events are flagged as needing a driver, the concert pickup gets one assigned, and the reminders list shows the dentist first, on Wednesday at 9 in the morning.
