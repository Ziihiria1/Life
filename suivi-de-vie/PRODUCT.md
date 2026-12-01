# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

One person, the owner, using the app privately on an Android phone. Nobody else ever opens it; no sharing, no other roles. French-speaking: all copy is in French.

They open it in four situations, all confirmed:

- **Planning the day** (morning or the evening before): review tasks, add new ones, choose what goes "en cours".
- **At the gym**: read today's session and mark it done, often one-handed, between sets.
- **Capturing an idea on the fly**: anywhere, in a few seconds, before it is lost.
- **Taking stock** (occasionally): look at where they stand on the life circle and on sport regularity.

## Product Purpose

A personal "suivi de vie" app that gathers four blocks in one place: a to-do list, a sports programme, a life circle, and an idea notebook.

Success, as defined by the owner: **they open it every day and it becomes the single reflex for tasks and ideas, so nothing gets lost elsewhere.** The bar for every change is therefore speed of capture and of daily review, ahead of analytics or decoration.

## Operating Context

- Delivered as a single-file HTML page published as a private claude.ai artifact, opened in the Claude app on Android.
- Data is stored per user in the artifact's database (`data/users/<id>/app/{todos,sport,life,notes,prefs}`), with a localStorage mirror. When the database is unavailable, data stays on the device only; the UI shows this with a cloud icon. Whether sync works on the owner's phone has not been confirmed.
- Short sessions, small screen, often one hand.

## Capabilities and Constraints

- **Aujourd'hui** (the default screen on opening; replaced the former Tâches tab): tasks have text, optional due date, priority (normal / prioritaire), status "à faire", "en cours" or "faite". The view shows a "N sur M terminées" counter for what is planned today (en cours, en retard, due today, plus today's sport session), then "À ne pas oublier" (priority tasks without date), up to 3 pinned ideas, "Plus tard" grouped by date, "Sans date", and a collapsible list of older finished tasks. Checked items stay in place until midnight. There are no À faire / En cours / Faites filters. Tapping a row opens its edit sheet; deletion and postponing can be undone.
- **Sport**: a 7-day programme where each day has a session title (empty means rest) and exercises (name, séries, répétitions, charge). A session is marked done per ISO week, with a count of consecutive complete weeks. Two starter presets exist. **The owner will redesign this block in depth later; until then it gets visual changes only, no functional changes.**
- **Life circle ("Cercle de vie")**: exactly three fixed categories (Loisirs, Famille, Sport), one ring each. Each ring holds an independent 0–100 % "actuel" value and an independent 0–100 % "objectif" value; the rings are not linked and can all reach 100 % at once. Categories cannot be added or removed. The app recreates any missing default category at startup. "Équilibre" = 100 − the mean absolute gap between actuel and objectif.
- **Ideas**: free text where the first line is the title; pin, search, delete with undo.
- Navigation: 4 tabs (Aujourd'hui, Sport, Vie, Idées) plus a separate "+" quick add for a task or an idea. No separate home screen.
- Light mode only, by the owner's explicit decision.
- Open product gaps (not yet decided): editing existing tasks and ideas; a history of the life circle over time.

## Brand Commitments

- Name: "Suivi de vie".
- Apple / iOS design language, explicitly requested by the owner (version 7 of the app). The original reference was soft indigo mobile app mock-ups; the indigo accent is kept.
- Light mode only.

## Evidence on Hand

- Two reference screenshots supplied by the owner (indigo mobile app mock-ups), used only as early visual direction.
- No real user data is available to designers, and none may be fabricated beyond clearly illustrative test content.

## Product Principles

1. **Capture first.** Adding a task or an idea must take seconds from any screen; nothing may slow that path.
2. **One daily reflex.** The app opens on what is actionable today; anything that does not help daily use is secondary.
3. **Forgiving by default.** Every destructive action can be undone; the owner never loses an entry by accident.
4. **Owner's decisions are binding.** Fixed choices (three rings, light only, no home, Sport deferred) are not reopened without the owner asking.
5. **Usable one-handed, in motion.** Big targets, essential information visible without scrolling, especially for the gym session.
