<div align="center">

# ⚖️ SwoccharOdhikar — Women's Digital Rights & Cyber Safety Bangladesh

### Promoting women's digital rights, Bangladesh cyber laws, online safety, and verified support — in বাংলা & English

<a href="https://github.com/"><img alt="Typing animation" src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=20&pause=1200&center=true&vCenter=true&width=640&lines=Bangla+%26+English;Cyber+Law+Awareness;Online+Safety+Guides;Verified+Helplines;Next.js+16+%7C+React+19+%7C+Tailwind+4"/></a>

![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)
![Tailwind](https://img.shields.io/badge/Tailwind-4-06B6D4?logo=tailwindcss&logoColor=white)
![i18n](https://img.shields.io/badge/i18n-Bangla%20%26%20English-006A4E)
![Status](https://img.shields.io/badge/Status-Production%20ready-brightgreen)

**[Overview](#overview) · [Features](#features) · [Pages](#pages--routes) · [Quick start](#quick-start) · [Structure](#project-structure) · [Content sources](#content--sources) · [Legal note](#legal-note)**

</div>

---

## Overview

**SwoccharOdhikar** (স্বরচর অধিকার) is a bilingual (Bangla/English) awareness platform about women's digital rights, cyber safety, and Bangladesh cyber-law awareness. It exists because many women in Bangladesh face online harassment, blackmail, and privacy violations without knowing their legal rights or where verified help exists.

The site covers:

- **Cyber Security Act, 2026** — especially Section 25 (sexual harassment, blackmailing, obscene content) with accurate punishments and educational examples.
- **Constitutional rights** — Articles 27, 28(2), 31, 32 explained in plain language.
- **Practical safety** — account security, privacy settings, consent, and evidence preservation.
- **Verified support** — PCSW, 999, 109, 1098, 16699 helplines with real `tel:`/`mailto:` links.
- **Education** — five curated YouTube videos (privacy-enhanced embeds) plus a knowledge-check quiz.

```text
Visitor ──► Learn rights ──► Stay safe online ──► Know where to get help
              (/laws)          (/safety)            (/help)
```

> ⚠️ **Important:** all legal content is educational only — not legal advice. See [Legal note](#legal-note).

---

## Features

- 🌐 **Fully bilingual** — every page in Bangla and English via `next-intl` with `/en` and `/bn` routes.
- 📜 **Accurate legal content** — sourced from official Bangladesh law portals, with official source links and a clear disclaimer.
- 🛡️ **Safety guidance** — account protection, privacy control, consent education, evidence preservation, and an interactive daily checklist.
- 🎥 **Video library** — 5 educational videos via `youtube-nocookie.com` embeds (one video links out to YouTube because its owner disabled embedding).
- 🧠 **Interactive quiz** — knowledge check on laws and safety.
- 🔍 **Site search** — searches pages, laws, videos, safety tips, and helplines.
- 🌙 **Dark/light theme** — `next-themes` with system-aware toggle.
- 📱 **Responsive & accessible** — mobile menu, skip link, semantic HTML, focus states, reduced-motion support.
- ⚡ **Smooth interactions** — gradient hover and scale animations on buttons and cards.
- 🔗 **SEO** — per-page metadata, `sitemap.xml`, `robots.txt`, localized routes.

---

## Pages & Routes

| Route | Content |
|-------|---------|
| `/` → `/en`, `/bn` | Hero, feature cards, awareness banner, footer |
| `/about` | Mission, what the platform offers, accuracy note |
| `/laws` | Cyber Security Act 2026, Section 25, constitutional rights, related laws, disclaimer |
| `/safety` | Safety guidelines (accounts, privacy, consent, evidence) + checklist |
| `/learn` | 5 YouTube videos + knowledge quiz |
| `/help` | "What should I do?" guide + verified helplines |
| `/privacy` | Privacy policy |
| `/search` | Site-wide search |

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Development server
npm run dev        # http://localhost:3000 → redirects to /en

# 3. Production build & serve
npm run build
npm start
```

**Requirements:** Node.js 20+, npm. No database, no authentication, no API keys required.

---

## Project Structure

```text
src/
├── app/
│   ├── [locale]/          # Localized routes (en, bn)
│   │   ├── layout.js      # Root layout: fonts, theme, navbar, footer
│   │   ├── page.js        # Homepage
│   │   ├── about/ laws/ safety/ learn/ help/ privacy/ search/
│   │   └── not-found.js   # In-segment 404
│   ├── global-not-found.js# Unmatched-URL 404 (bilingual)
│   ├── sitemap.js  robots.js  globals.css
├── components/
│   ├── home/              # Hero, FeatureCards, AwarenessBanner
│   ├── layout/            # Navbar, Footer, LanguageSwitcher, ThemeToggle
│   ├── safety/ learn/ search/  # Interactive widgets
│   └── ui/                # Button variants
├── data/                  # laws.js, safety.js, videos.js, emergency.js, ...
├── i18n/                  # next-intl routing/request/navigation
├── lib/                   # constants, utils
├── messages/              # en.json, bn.json
└── proxy.js               # Locale middleware
```

---

## Content & Sources

- Legal text is based on the **Cyber Security Act, 2026** and official Bangladesh legal portals (`bdlaws.minlaw.gov.bd`, `dpp.gov.bd`, `ictd.gov.bd`).
- Helpline details come from official Bangladesh Police / government sources — **verify before relying on them**.
- Videos are third-party educational content; titles/descriptions credit the original channels.
- The hero image is **CC0** (Pixabay via Wikimedia Commons).

---

## Legal Note

The legal information on this website is intended solely for **educational and awareness purposes**. It does not constitute professional legal advice. The interpretation and application of laws may depend on the facts of each case and the decisions of competent authorities or courts. **Consult a qualified lawyer or relevant authority before taking legal action.**

---

<div align="center">

Built for awareness. Share responsibly. 💜

</div>
