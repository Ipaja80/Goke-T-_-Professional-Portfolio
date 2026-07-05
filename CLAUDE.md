# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Current State (as of July 2026)

This repository (`Ipaja80/Goke-T-_-Professional-Portfolio`) is currently **empty** — it has no commits on a default branch and contains no source code, build configuration, or documentation yet. Based on its name, it is intended to hold a professional portfolio site for Goke T.

## Guidance for Working in This Repository

- There are no build, lint, or test commands yet. Do not assume a toolchain (npm, Vite, Jekyll, Next.js, etc.) until one is actually present in the repository — inspect the files before running any commands.
- As a portfolio project, expect it to become a static or lightweight web project (plain HTML/CSS/JS, a static-site generator, or a small frontend framework), likely deployed via GitHub Pages or a similar static host.
- When the first project scaffolding lands, update this file with:
  - Commands to install dependencies, run a dev server, build, lint, and test.
  - The high-level structure of the site (pages, components, styling approach, assets).
  - The deployment target and how deploys are triggered (e.g. GitHub Pages branch or Actions workflow).
- The same owner's `Ipaja80/praveno-app` repository is a dependency-free single-file PWA; if this portfolio follows a similar zero-build approach, document that explicitly so assistants don't introduce unnecessary tooling.
