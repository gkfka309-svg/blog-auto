# Blog Auto

A minimal Windows desktop helper for preparing Naver Blog content.

## Current status

This repository contains the first Electron UI scaffold:
- One simple screen for entering a topic, keyword, length, and extra instructions.
- Opens Naver Blog in the user's default browser. The user signs in manually.
- Saves article text and metadata under Documents/BlogAuto.
- Does not automate Naver login or bypass Naver publishing controls.

AI generation, image generation, weekday scheduling, and Naver publishing integration are **not connected yet**. Do not treat this scaffold as a finished or unattended publishing app.

## Requirements

- Windows 10/11
- Node.js 20+ and npm

## Run locally

```bash
npm install
npm start
```

## Build Windows installer

```bash
npm run dist
```

The installer is written to the `dist` directory.

## Security

Never commit API keys, Naver passwords, browser cookies, or session tokens. The app intentionally opens the user's normal browser for manual sign-in.

## Naver publishing

Use Naver's own supported editor and scheduling features. This project does not contain browser macros or direct-posting code. Confirm current Naver terms and supported integration options before adding any unattended publishing behavior.