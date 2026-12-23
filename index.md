---
layout: default
title: How LLM agents use tools - independent reading study
---

# How LLM agents use tools: an independent reading study

This site is a **work in progress**. It publishes hand-read notes on real agent runs (discovery split only). Nothing here is a final result yet.

## Method
- Read each run step by step. Scripts pick runs; they never replace reading.
- Discovery half of tasks only. The confirm half is never opened.
- For each run: what was asked, the turning point, what the agent knew, what it did, what it told the user, and what surprised us.
- Passes are read too. We ask what went wrong that nobody noticed.

## Notes so far

| Benchmark | Model | Runs saved | Notes |
|---|---|---|---|
| tau2-bench `banking_knowledge` | claude-opus-5 | 30 of 40 (runs 1-10, 21-40) | [notes]({{ site.baseurl }}/notes_tau2_claude-opus-5) |
| Toolathlon | claude-4.5-opus | 30 of 40 (runs 1-30) | [notes]({{ site.baseurl }}/notes_toolathlon_claude-4.5-opus) |

Runs 11-20 of the tau2 set and runs 31-40 of the Toolathlon set are still being read.
Some Toolathlon runs were read partly, because our source dump cut them at step 45. Each note says so.

## Early patterns (not yet counted, not yet tested)
These are observations from single runs. They are **not** findings until we count them across all discovery runs.

1. **Answer keys that disagree with the written policy.** In several tau2 banking tasks, following the knowledge base exactly failed the run (tasks 101, 068, 066, and 026 in other runs).
2. **State hashes that ignore arguments.** Some discoverable-tool logs are keyed by tool name only, so skipping a required read call can still pass (task 089).
3. **Identical agent actions, opposite grades.** Task 049: same writes, one pass and one fail. The only difference was a user-side call the agent cannot see.
4. **Self-validation that cannot fail.** Toolathlon agents read back their own file and declared success without comparing it to the reference format.
5. **Passes that hide flaws.** Dropped fields, unread pages, and false safety claims all passed.

## Data and licence
Only our own notes and run IDs are published. No raw traces and no conversations from HAL, AgentSuite or cx_cmu are reposted.
