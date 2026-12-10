# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary: employers.** Recruiters, hiring managers and data/AI engineering leads deciding whether to interview Mohamed for a full-time Data or AI engineering role. They often skim the page for under a minute, usually on a laptop and sometimes on a phone, looking for proof of production work, the stack they hire for, and whether he can work for them (remote or relocation).
- **Secondary: clients.** Companies that need a data platform, pipeline or AI system built and are weighing freelance or consulting help. They need the same proof, plus a clear way to start a conversation.

## Product Purpose

mohamedelkorchi.com is Mohamed El Korchi's personal site: it shows that he designs, builds and runs data and AI platforms end to end, and turns that proof into a conversation (email, LinkedIn, resume download). Success means a qualified employer or client contacts him, or downloads the resume after seeing the work.

## Positioning

A Data Engineer who also does AI (his official job title at Freshtrack is "AI & Data Engineer"), not a web developer. What others cannot truthfully copy: six production data and AI systems he designed and runs at Freshtrack, a NASA Space Apps 2026 project (FIREBRIDGE) where he built the data platform and the AI agent, and open-source platforms with published results from real runs. His recurring theme is making messy, real-world data trustworthy before anything is built on it.

## Operating Context

- Visitors arrive from LinkedIn, the resume, GitHub, job applications and direct links to case studies (`/work/...`) or project tabs (`/#firebridge`, `/#predictive-maintenance`, `/#smart-farming`).
- The resume PDF is generated from the same content (`npm run resume`) and must stay ATS-clean; site and resume must agree on facts.
- Static Astro site served from a Docker image on a VPS shared with FIREBRIDGE production; Google Analytics only after consent.

## Capabilities and Constraints

- All site text lives in `src/data/profile.ts`; case studies in `src/pages/work/`.
- Availability to show: open to remote roles and to relocation. Languages to show: English.
- Freshtrack is private: describe its systems generically. Public tool names (NiFi, n8n, Databricks, PostgreSQL/PostGIS…) may stay; never screenshots, workflow layouts, endpoints, client names or internal URLs. Delegated decision (2026-12-10): drop fine-grained internal figures (alert-type counts, stage counts, zone counts) from the site in favour of what each system does.
- The phone number appears only in the resume PDF, never on the site.
- Simulated data must always be labelled as simulated (Predictive Maintenance fleet, Smart Farming probes).
- No figures without context: numbers appear only where the visitor can tell what they measure.

## Brand Commitments

- Name: Mohamed El Korchi. Role line: "AI & Data Engineer" (official title); he describes himself as a data engineer first.
- The site must look nothing like FIREBRIDGE (its own product, with its own identity).
- Lean on text: diagrams and interactions carry the detail; recruiters should not have to read paragraphs.
- The first screen is one claim, a short intro, two actions and a drawing of how his systems work, centred with room around it. No tags, stack pills or stats row (a tag-heavy hero was rejected as "traditional" on 2026-11-25), and no dense diagram packed under the intro (rejected as "large and stacked" on 2026-12-10); the full architecture diagrams sit one scroll down.
- The look is sleek and product-grade, like the Linear, Vercel or Stripe websites, in light and dark with a switch (chosen on 2026-12-10). Themed worlds are out: a departures board, a container yard and fanfold paper were all rejected.
- Visitors have called the current look "AI slop" / "AI design"; the redesign must read as deliberately authored, not template-generated (2026-12-10).

## Evidence on Hand

- **Freshtrack (current job, since Dec 2023):** data and AI platform behind ~20,000 sea, road and air shipments a year; six production systems (maritime track & trace, truck IoT & cold chain, email-to-API bookings, document AI, carrier data provider, analytics & AI). Case study: `/work/tracking-platform/` (Container Tracking & Schedules Platform: 24 carriers, author of 1,412 of 1,421 commits). Site: freshtrack.ma.
- **FIREBRIDGE (NASA Space Apps Challenge 2026, team of 4):** 26 years of NASA FIRMS fire records (666.9M), Airflow, PostGIS releases, an LLM agent with a number guard; live at ogote.com; three public repos; case study `/work/firebridge/`; NASA certificate in `public/images`.
- **Predictive Maintenance Platform (open source, simulated fleet):** Kafka, Spark, Delta Lake, MLflow, Airflow, FastAPI, Grafana; results from the repo README.
- **Smart Farming Platform (open source, simulated probes, real weather):** MQTT, TimescaleDB, dbt, Dagster.
- **Smaller work:** Document OCR pipeline, session-based recommender (Master's research, 4% better than baselines), Twitter ETL, Docker Inspector (`/work/docker-inspector/`, secondary).
- **Experience:** Freshtrack; Brocoli Data and AGILISYS part-time internships (2023); Master's in Big Data & AI, Ibn Zohr University.
- **Absent, never fabricate:** testimonials, client logos, employer endorsements, a portrait photo (none on hand), uptime/cost/latency figures for Freshtrack beyond those above.

## Product Principles

1. Proof before claims: every claim points to a system, a diagram, a repo or a number with context.
2. Production work leads; hackathon and open-source projects follow, clearly labelled for what they are.
3. Show the data, not the decoration: the subject (data flowing, being checked, becoming trustworthy) is the identity, used once and well.
4. Respect a 60-second skim: the role, the best proof, availability and a way to reach him must all be findable without scrolling far or reading paragraphs.
5. Honest by default: simulated is labelled simulated; private work stays generic.

## Accessibility & Inclusion

WCAG 2.2 AA: text contrast at least 4.5:1, touch targets 44px on touch devices, keyboard-operable interactive diagrams, reduced-motion paths for every animation, and no auto-moving content without a way to pause it.
