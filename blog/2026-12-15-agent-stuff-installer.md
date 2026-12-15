---
slug: agent-stuff-installer
title: Agent Skill Installer is now Agent Stuff Installer
authors: [omry]
tags: [engineering, projects, open-source]
description: Agent Skill Installer is now Agent Stuff Installer. Install asi-tool and use the shorter asi command starting with version 0.8.0.
---

The initials stay the same. The command gets a lot shorter. Starting with
0.8.0, install `asi-tool` and run `asi` instead of `agent-skill-installer`.

<!-- truncate -->

## Why “Stuff”?

A skill’s `SKILL.md` might tell an agent how to run a command. The machine
still needs the executable. ASI can already install that tool alongside the
skill, add instructions for the agent, and configure hooks.

The new name reflects two near-term plans for ASI. One is to install agent
plugins. The other is to manage global `AGENTS.md` files independently of
individual skills. That would let you write your coding preferences once
and choose which agents receive them.

## Try 0.8.0

From a directory containing `SKILL.md`, preview what installing the skill
for Codex would change.

```bash
uv tool install asi-tool
asi install . --agent codex --scope global --dry-run
```

The preview shows where the skill would go and which configuration files
would change. It runs no builds and installs nothing. Remove `--dry-run` to
install the skill, then run `asi list` to see what ASI manages.

## Already using Agent Skill Installer?

Your installed skills stay in place. If your scripts still use the old
command or Python imports, the `agent-skill-installer` compatibility package
keeps them working while you migrate. The old command prints a deprecation
warning each time it runs.

The [migration guide](https://github.com/omry/asi/blob/main/docs/migration.md)
covers pip, pipx, uv, and the switch from `agent_skill_installer` to `asi_tool`.

[Release notes](https://github.com/omry/asi/releases/tag/v0.8.0) · [Source](https://github.com/omry/asi)
