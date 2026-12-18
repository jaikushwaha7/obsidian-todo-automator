# Obsidian Todo Automator

Daily, weekly, monthly and annual review cycles for your Obsidian tasks, with roll-over and a live dashboard.

Version 0.3.0 · MIT · https://github.com/jaikushwaha7/obsidian-todo-automator

## What it does

A five-skill plugin that runs your task system in Obsidian on four cadences. It creates the day's, week's, month's and year's notes, inserts recurring tasks in Obsidian Tasks syntax, rolls unfinished items forward, computes completion stats and writes retrospectives. A dashboard skill writes a Dashboard.md with live Tasks and Dataview queries. Every skill confirms the vault folder before touching it and never moves, renames or deletes notes.

## Benefits

- **Nothing falls through the cracks**: Unfinished tasks are rolled forward automatically with updated due dates.
- **Routines without effort**: Recurring daily, weekly, monthly and annual tasks are inserted in Tasks plugin syntax (🔁 📅 ⏫).
- **Real progress numbers**: Completion rates, best and weakest weeks and months, and a year-in-numbers table.
- **Built-in reflection**: Each cycle writes a structured retrospective (wins, lessons, what to carry forward).
- **Always-current dashboard**: Dashboard.md uses live queries, so it updates as you tick tasks off inside Obsidian.
- **Safe by design**: Every skill asks before reading or writing your vault or cloud storage and never deletes notes; Claude Code users can add an optional automatic check.
- **Fits your vault**: Folder names are detected automatically; templates are easy to edit.

## How to use it

- Daily review / start my day
- Weekly review / plan my week
- Monthly review
- Annual review / year in review
- Open dashboard

## Requirements

- A local Obsidian vault connected to the session
- Obsidian Tasks plugin; Dataview plugin for the dashboard tables
- Optional, Claude Code only: the vault-guard hook in extras/

## Install (Claude Code)

```
/plugin install obsidian-todo-automator --marketplace jaikushwaha7/obsidian-todo-automator
```
