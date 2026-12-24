# PRD: meeting-notes

Paste meeting notes and see the action items sorted by owner.

**Status:** approved and built. Live at https://tik-sargsyan.github.io/meeting-notes/. Teaching demo, fake data only.

## User
A product manager who leaves each meeting with raw notes and has to follow up with several people.

## Problem
Action items get lost after meetings. They sit in the middle of long notes, and some never get an owner.

## The ONE core feature
Paste notes, click **Find action items**, and see one group per owner with that person's tasks.

| Line in the notes | Where it goes |
|---|---|
| `@Ani send the pricing draft by Friday` | Under **Ani** |
| `TODO: book the user interviews` | Under **No owner**, shown first |
| Any other line | Ignored |

## Acceptance criteria
1. **Sorted by owner.** Given notes with `@Name` lines for three people, when I click Find action items, then I see three groups in A to Z order, each with only that person's tasks.
2. **No owner is visible.** Given a `TODO:` line with no name, when I click Find action items, then the task appears in a "No owner" group above all other groups.
3. **Samples work in one click.** Given the page is open, when I pick one of the 8 sample meetings, then its notes fill the box, ready to run.
4. **Nothing found.** Given notes with no `@Name` or `TODO:` line, when I click Find action items, then I see a message that shows the two formats, and no empty groups.
5. **Notes stay private.** Given I paste any text, when I click Find action items, then the browser sends no network request that contains it.

## NOT building
- Login, accounts or a database. A refresh clears the page.
- Live AI. The demo uses the two line formats above and does not read free prose.
- Reminders, or Slack, Jira, email or calendar links.
- Audio recording or transcription.
- Editing, ticking off or exporting tasks.
- Any real customer or company data.

## Assumptions
- Fixed line formats are enough to show the magic moment in class.
- Success for the demo: a first-time viewer gets from sample to sorted list in under 10 seconds.
