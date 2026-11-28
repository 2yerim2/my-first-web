# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

A beginner's static website: plain, standalone HTML files with no build step, package manager, tests, or linter. To run, open any `.html` file directly in a browser (refresh with F5 after edits).

## Conventions

- Styling lives in one shared `style.css`, linked from every page's `<head>`. The pages were originally CSS-free; the user later asked to style all of them. Put style changes in `style.css`, not inline.
- Light/dark mode: shared `script.js` (loaded in `<head>`, not deferred, so the theme is set before first paint) sets `data-theme` on `<html>`, saves the choice in `localStorage`, and injects the top-right switch button. Dark colors are the `:root[data-theme="dark"]` variables in `style.css`. New pages must include both `style.css` and `script.js`. Do not add other JavaScript unless asked.
- Content is written in Korean (`<html lang="ko">`, `<meta charset="UTF-8">`). Keep files UTF-8.
- The user is a complete HTML beginner. Pages should stay simple and readable, and code examples are shown with escaped tags (`&lt;p&gt;`) inside `<pre>`.

## Pages

- `index.html` — minimal first page.
- `html-guide.html` — HTML tutorial; each section shows code (in `<pre>`) next to its live rendered result. Uses in-page `#id` anchors for the table of contents.
- `airport-words.html` — English–Korean airport vocabulary, one `<table>` per category (English / Korean / pronunciation), plus a phrase table.

Pages link to each other with relative hrefs (e.g. `index.html`), so keep all files in the same folder.
