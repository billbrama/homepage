---
title: 'CLI tools I use'
description: 'A short list of the non-standard command line tools I keep around'
pubDate: 'Jun 21 2026'
---

I like keeping my command line setup fairly small. These are the non-standard tools currently worth mentioning.

**Updated Aug 21, 2026:** I now use `watchexec` instead of `cargo watch` for Rust projects and `process-compose` instead of `mprocs` for running multiple long-lived commands.

## Terminal basics

`nvim` is my editor. `tmux` keeps sessions, panes, and long-running work organized.

`starship` handles the shell prompt, while `fzf` is the fuzzy finder I reach for in scripts and interactive workflows.

## Better defaults

A few tools replace or improve the standard Unix defaults:

- `lsd` for directory listings
- `bat` for reading files with syntax highlighting
- `fd` for finding files
- `rg` for searching text
- `delta` for nicer Git diffs

## Git and workflow

`lazygit` is useful when I want a quick terminal UI for Git state.

`tuicr` is for reviewing diffs in the terminal, especially AI-generated changes.

## Monitoring and navigation

`htop` gives a better process view than the default tools.

`nnn` is a fast terminal file manager.

`process-compose` is useful for running multiple long-lived commands in one terminal view.

## Rust workflow

`watchexec` is my file-watching tool for Rust projects, replacing `cargo watch`.

## Fun extras

Not everything has to be practical. `cowsay` and `asciiquarium` are still installed because sometimes the terminal should be a little less serious.
