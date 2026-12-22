---
name: Suivi de vie
description: A personal daily app (tasks, sport programme, wheel of life, ideas) built as a small stack of rounded cards per page, in lemon, vivid blue and ink on a neutral grey ground.
colors:
  ground-grey: "#eeeef0"
  card-white: "#ffffff"
  hover-grey: "#f6f6f7"
  pressed-grey: "#e6e6e9"
  ink: "#151515"
  text-secondary: "#5d5d63"
  placeholder: "#68686e"
  control-border: "#85858b"
  lemon: "#f5f85e"
  lemon-hover: "#e9ec4c"
  lemon-pressed: "#dde03f"
  blue: "#3a57e0"
  blue-hover: "#3049c4"
  blue-pressed: "#2a40ad"
  blue-text-secondary: "#f3f5ff"
  link-blue: "#3049c4"
  line-1-green: "#007852"
  line-2-magenta: "#c04191"
  line-3-orange: "#c84a05"
  line-4-purple: "#62259d"
  separator: "rgba(21,21,21,.09)"
  fill: "rgba(21,21,21,.06)"
  fill-strong: "rgba(21,21,21,.11)"
  faint: "rgba(21,21,21,.3)"
  danger-fill: "#e4002b"
  danger-text: "#c8102e"
  danger-text-on-blue: "#ffe1e1"
  warning-fill: "#ff8c1a"
  warning-text: "#ad4500"
typography:
  display:
    fontFamily: "Outfit, system-ui, -apple-system, sans-serif"
    fontSize: "2.75rem"
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "-0.03em"
  large-title:
    fontFamily: "Outfit, system-ui, -apple-system, sans-serif"
    fontSize: "2.375rem"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.03em"
  title-2:
    fontFamily: "Outfit, system-ui, -apple-system, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 600
    lineHeight: 1.17
  title-3:
    fontFamily: "Outfit, system-ui, -apple-system, sans-serif"
    fontSize: "1.3125rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Outfit, system-ui, -apple-system, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.32
  subhead:
    fontFamily: "Outfit, system-ui, -apple-system, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.33
  footnote:
    fontFamily: "Outfit, system-ui, -apple-system, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.38
  caption:
    fontFamily: "Outfit, system-ui, -apple-system, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 400
  tab-label:
    fontFamily: "Outfit, system-ui, -apple-system, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 500
rounded:
  xs: "10px"
  sm: "14px"
  md: "20px"
  lg: "28px"
  card: "30px"
  full: "999px"
spacing:
  "0-5": "2px"
  "1": "4px"
  "1-5": "6px"
  "2": "8px"
  "3": "12px"
  "4": "16px"
  "5": "20px"
  "6": "24px"
  "8": "32px"
  "10": "40px"
components:
  card:
    backgroundColor: "{colors.card-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "20px 4px 8px"
  card-lemon:
    backgroundColor: "{colors.lemon}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
  card-blue:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.card-white}"
    rounded: "{rounded.card}"
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.card-white}"
    typography: "{typography.body}"
    rounded: "{rounded.full}"
    height: "54px"
  button-done:
    backgroundColor: "{colors.lemon}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    height: "54px"
  quick-add:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.lemon}"
    rounded: "{rounded.full}"
    size: "60px"
  tab-active:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.card-white}"
    rounded: "{rounded.full}"
  chip-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.card-white}"
    rounded: "{rounded.full}"
    height: "38px"
  date-highlight:
    backgroundColor: "{colors.lemon}"
    textColor: "{colors.ink}"
    typography: "{typography.display}"
    rounded: "{rounded.sm}"
  checkbox:
    size: "26px"
    rounded: "{rounded.full}"
  search-field:
    backgroundColor: "{colors.card-white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.full}"
    padding: "12px 16px"
---

# Design System: Suivi de vie

## Overview

Each page is a big title on a neutral grey ground, then a small stack of rounded cards: one card per block of the page. On Aujourd'hui the title is the date, the day and month marked with a lemon highlight; elsewhere it is the tab's name. Colour carries meaning: **lemon is sport, blue is the day's tasks, white is everything else.** A coloured card tucks 18px under the card that follows it, and a white card tucks under a coloured one, like cards dealt on a table; two cards of the same colour never touch (Aujourd'hui with a session: lemon, white, blue). The look is friendly, round and flat: large radii, solid colour fields, round ink buttons, one geometric sans. It is a personal daily app, in French, used one-handed on a phone; iOS gestures and sheets are kept.

This world replaced the « Ligne » signage world (bleu nuit plaques, transit stations), judged too hard. It rejects dark heavy plaques, cream or beige grounds, hard square shapes and glass blur. Light mode only.

**Key Characteristics:**
- Neutral grey ground; cards white, lemon or blue; ink for text and for the strongest controls.
- Radii are generous: 30px cards, 28px groups, pills for every button, chip and field.
- A coloured card overlaps the next card by its own radius; white cards simply follow each other.
- Outfit throughout, one variable font, self-hosted.
- Flat: only floating things (dock, quick add, floating action pill, sheets, toast) cast a shadow, plus the soft edge of a card laid over a coloured one.

## Colors

### Card tones
Cards re-map the semantic tokens, so every component inside adapts without its own rules.
- **Lemon** (lemon) = sport: the Séance du jour card on Aujourd'hui, the head panel of the session card on Sport (title, subtitle, Salle / Maison, and on fight day the two cue words in title size between guillemets; the exercise list stays white). Ink text, ink controls; separators and fills are ink at low alpha.
- **Blue** (blue) = the day's tasks: À faire on Aujourd'hui, nothing else. White text (5.8:1), white checkboxes with a blue tick, white links; overdue is a solid « en retard » badge (red text on a white pill), the same badge as on light cards (red text on a pale red pill).
- **White** (card-white): everything else, including the wheel (its four pillar colours read best on white), the week, the plan, the plan offer, ideas.

### Ink and greys
- **Ink** (ink): text, done marks, primary buttons, the active tab, the quick-add « + », selected chips and time slots.
- **Text secondary** (text-secondary): at least 4.5:1 on white, grey and lemon.
- **Control border** (control-border): chevrons and empty marks, at least 3:1 on white.
- **Ground grey** (ground-grey): the page, sheets and the browser theme colour.

### Accents
- **Link blue** (link-blue): text links and the focus ring on light surfaces.
- **Lemon** also marks « next » and highlights: the date on Aujourd'hui, the next segment of the day's progress, S8 and S16 on the 16-week plan, the « + » and undo actions on ink.

### Pillars
**Line 1 to 4** (line-1-green, line-2-magenta, line-3-orange, line-4-purple) belong to the four wheel-of-life pillars only: their numbered pastille, their ring and its tint track on the wheel, their percentage pill, their sliders. Each holds at least 4.5:1 against white, so white text sits on them.

### Named Rules
**The Tone Cascade Rule.** A card sets its tone; components read `--surface`, `--text`, `--on` and `--on-mark` and never hard-code a card colour.

**The Meaning Rule.** A card is lemon only if it is about sport and blue only if it holds the day's tasks. Never assign a tone by position.

**The Ink Is Action Rule.** The primary action of a view is an ink pill. Blue is a card colour and a link colour, never a primary button.

## Typography

**Font:** Outfit (with system-ui, -apple-system, sans-serif), one variable file, weights 400 to 600 in use.

**Character:** geometric and round, friendly at display sizes and plain at body size. Sizes are in rem so the phone's text-size setting scales them.

### Hierarchy
- **Display** (600, 2.75rem, 1.02, -0.03em): the date on Aujourd'hui only. Uses the large title size at 360px wide and in short landscape.
- **Large title** (600, 2.375rem, 1.08, -0.03em): page titles and the session name in its card.
- **Title 2** (600, 1.5rem): the chosen time in the time picker.
- **Title 3** (600, 1.3125rem, 1.2): card headers.
- **Body** (400, 1.0625rem, 1.32): rows, inputs, buttons (buttons at 600).
- **Subhead** (0.9375rem): row subtitles, chips, segmented labels, toast text.
- **Footnote** (0.8125rem): helper text under groups.
- **Caption** (0.75rem): plan labels, pastille numerals. **Tab label** (500, 0.6875rem).

### Named Rules
**The Tabular Numeral Rule.** Counts, times, durations, scores and loads use tabular figures.

## Layout

One centred column, at most 560px wide, 16px gutter (safe-area aware). Spacing on a 4-point scale. A page opens with its title and the round header button (offline and save status; an orange badge when a backup is due and the page shows no backup line, which opens « Tes données »), then the Sunday review reminder as a white pill with an ink action. When a backup is due (data only on the phone, none for 7 days) and no review is waiting, a white pill « Pas encore de sauvegarde » or « Dernière sauvegarde il y a N jours » with an ink « Sauvegarder » opens « Tes données »; it leaves once a backup is made. One reminder line at a time: the review first, then the backup. Then the inline add row, then the cards: Séance du jour, À faire, then Chaque jour. Chaque jour is one white row « Chaque jour · 1 sur 3 › » (« Tout est fait » once every item is ticked) that opens the list; a quiet « Replier » row closes it. With no daily item yet it is a single white row under À faire (« Chaque jour · Ajouter »), never an empty card above the tasks. Cards carry their own header; rows inside use 16px inner padding. The dock floats 10px above the bottom safe area: a white pill of four tabs, the active one an ink pill; the 60px ink quick-add « + » sits above it on the right. On Sport, the session's action floats as an ink pill beside the « + » (16px apart): « Noter les charges » for a strength session, whose sheet ends with « Enregistrer et marquer faite », otherwise « Marquer comme faite »; either confirms in place for 3 s. Sheet grammar: a bottom ink pill commits, the left text button « Annuler » reverts, swiping down or tapping outside closes and keeps; a sheet with nothing to edit says « Fermer ». Sheets rise from the bottom on the grey ground with 30px top corners.

## Elevation & Depth

Flat colour fields. Shadows only for: the dock and quick add (`shadow-float`), the floating action pill and the ok bar, sheets (`shadow-sheet`), the slider knob, and the upward soft edge of a card laid over a coloured card (`shadow-stack`).

## Shapes

Radii: 10, 14, 20, 28, 30 and pill. Every checkbox, week mark and pastille is a full circle. Progress is drawn as rounded segments: one per planned item on Aujourd'hui (done in ink, next in lemon with an ink outline), sixteen on the MMA + 10 km plan (done in ink, current in blue; the two fights and the 10 km in lemon with an ink outline, the two run tests outlined only; a current key week carries a lemon inset ring). Labels sit under their week: S1, Combat, 10 km, then Combat (or S16 when the second fight is dropped or earlier). Under the plan's title, the countdown to the next fight in semibold ink (« Combat dans 14 jours », « Aujourd'hui : combat ») once it is 35 days away or less. « Dates clés » shows only the next date and a « Voir les N dates » row; opened, past dates read « Passé · » and a test with no run logged that week « Manqué · » in red. The second fight's row opens a sheet with a date field and « Pas de combat 2 »; the plan's camps, taper and recovery follow that date. The date field exists only while both camp weeks are still ahead; after that the sheet says the date no longer moves, keeps « Pas de combat 2 », and an unconfirmed fight reads « date fictive » instead of « à confirmer ». Run steps as rounded bars sized to their duration.

## Components

- **Sheet title bar:** Annuler, title, action in three columns; a long title is cut with an ellipsis and never covers the side links.
- **Focus and fixed chrome:** `html` carries scroll padding for the title bar and for the dock plus the « + », so a focused element never lands under them.
- **Card** (`.blk`, tones `.t-y`, `.t-b`, `.t-w`): built at render time. A card opens at each section header or at a block marked `data-blk`, and runs to the next one. `data-tone` chooses the tone.
- **Buttons:** ink pill, 54px; done state lemon with ink text; ghost on fill with ink text.
- **Checkbox:** 26px circle, 2px ink ring, filled with `--on` and a `--on-mark` tick when done.
- **Chips:** 38px pills on fill; selected in ink.
- **Segmented control:** pill track on fill, ink thumb, 44px segments.
- **Exercise rows:** the set count or duration sits in a small fill pill at the end of the row. On another day, an outlined « Récup » pill with a timer icon sits below and starts the rest countdown.
- **Inline add row** (Aujourd'hui): focused, it shows one summary chip (« Aujourd'hui · Modifier », like quick add) that opens the full options; a small ink « Ajouter » pill appears at the row's end once there is text.
- **Séance du jour row** (Aujourd'hui): once a set is ticked, its subtitle reads « N séries sur T » until the session is marked done. Ticking a strength session there opens « Charges » when loads are still to note.
- **Warm-up row** (today's strength session): the leading warm-up items (footing or cardio, mobility, balance) fold into one « Échauffement » row with a « 12 min › » pill that opens the detail, one circle that ticks them all, and their names in secondary text. Opened, the items keep their own circles and timers, indented.
- **Long names:** exercise names wrap anywhere rather than overflow; a session title over 18 characters drops to title-2 size.
- **Set circles** (today's session only): under each exercise, one 32px ringed circle per set, numbered (a single unnumbered circle when there is one set or a duration). Tapping one ticks it and those before it (ink fill, white tick); tapping a ticked one unticks back to it. A new tick starts that exercise's rest at once; the rest length stays as a quiet secondary timer label at the row's end to start it by hand. The next set to do carries a thicker ink ring, on the exercise in progress or else the first unfinished one. A finished exercise's name turns secondary. When every set is ticked the rest stops; if loads are still to note, the « Charges » sheet opens with the proposed loads already typed in (« Enregistrer et marquer faite » validates, « Annuler » leaves nothing), otherwise a toast says so. Every loaded exercise has a « Série ratée » chip; main lifts follow the max-based target, accessories earn one step (1 kg dumbbell, 2,5 kg bar) after two sessions running with every set ticked at the same load.
- **Work timer**: a timed item in today's session shows its value pill with a small ink play disc; tapping it runs the countdown in the rest bar's slot, phase by phase (rounds: Shadow 30 s, Explosion 10 s, Gainage 20 s; breathing: Inspire 4 s, Expire 6 s; per-leg holds: left then right), with a short vibration at each change, « Pause » / « Reprendre » and « Stop ». At zero it ticks the item's next set, which starts the rest.
- **Rest bar** (`.restbar`): ink pill in the anchored action's slot above the dock. While it runs it replaces that action and spans the full column; the « + » steps aside during a live session and a rest, so the bottom holds one floating thing above the dock. The screen-sleep warning shows once per app run. It moves to the top while a sheet is open. Returning to Sport mid-session scrolls to the exercise in progress.
  - Contents: big tabular countdown, what comes next (« Série 2/3 · Squat barre », or « Ensuite : … » between exercises; under the countdown below 430px), −15 / +15 ghost pills, lemon « Stop »; keys stay 6px apart at 320.
  - Without a wake lock, the name line reads « Laisse l'écran allumé » for six seconds instead of a toast over the circles.
  - A lemon line along the bottom empties with time. The screen stays on while it runs (Wake Lock), and is released once the bar is gone or paused.
  - At zero the bar turns lemon, vibrates and beeps.
  - −15 / +15 change this rest only. If the length changed, the bar asks « Toujours 2 min 45 ? » with an ink « Garder » and a ghost « Non ». « Garder » saves it for that exercise, with an undo toast.
- **Task sheet:** Statut (segmented), then Échéance (Aujourd'hui, Demain, Date…, Sans date), a small « Moment » subhead (Matin, Après-midi, Soir, Heure…), then a « Prioritaire » switch row. Date, moment and priority never share one chip group.
- **Week strip** (Sport): a planned day is a button that opens its session in a sheet (the strip replaces the old seven-day list of the plan). A done day is a filled circle with a tick, a planned day an ink ring, a planned day already past and not done a dashed ring (spoken « manquée »), rest a dot. Today carries an outer ring; below 360px the circles are 30px and the ring sits closer.
- **Programme sheet** (Sport, plan on): the plan card ends with an « Allure et maxima » row (trail: « N à renseigner » or the pace) that opens « Programme »: Allure 10 km, Tes maxima (a max opened from there returns to it), then « Arrêter le programme ». The page itself keeps the session, the week and the key dates.
- **Plan offer** (Sport without the plan): white card, below today's session when one is planned, with the plan's summary, then an ink pill « Démarrer cette semaine » and a ghost pill « Autre programme… ».
- **Card header action** (`.hdrbtn`): a fill pill at the right of a card title (« Réorganiser »); on the blue card it sits on the darkest blue so its white label stays above 4.5:1. When active it turns into an `--on` pill reading « OK ».
- **Moment subheads** (`.hdr2.mo`): Matin, Dans la journée, Après-midi, Soir split À faire and Chaque jour, in that order; with one item per moment there are no subheads, the order alone says it. In-progress and late tasks come first in their own group, without a subhead, followed by « Reporter ». The subheads appear only when the remaining items span at least two moments. A time decides the moment (before 12h, 12h to 18h, from 18h). Without a time, the picked chip decides it.
- **Reorder handle** (`.grip`): three short lines at the row's end, 48px wide. Only items without a time get one. Dragging lifts the row with the float shadow while the others slide. Arrow keys move it one place.
- **Header button:** 48px white circle with the cloud icon when synced. Otherwise a white pill with the icon and one word, « Local » or « Hors ligne »; an orange dot at its corner when a backup is due, except on Aujourd'hui while its backup line says so.
- **Cue words**: the mental-prep item that asks for two cue words carries two 44px fields side by side; they save as you type and come back on fight day.
- **Safety line**: a session with a medical rule (fight day) shows it first, under the head, in a grey rounded box in footnote size.
- **Loads sheet** (end of session): a one-line lead, then one row per exercise: name, sets × reps and target, the load field (44px) on the right, and under the name a quiet « Série ratée » toggle (18px box, 44px hit area, red when on). Loads with a target or a history come prefilled. A main lift with no max gets a row « Sans max, pas de charge cible pour … : le renseigner ». « Enregistrer et marquer faite » sticks to the bottom; the anchored bar then says « Séance faite · N sur P » (or the raised maxima) with no extra toast.
- **Long-press hint:** a footnote under À faire, until the row menu has been opened once.
- **Switch:** ink when on (blue stays for cards and links).
- **Wheel:** one thick ring per pillar, laid on a 14 % tint track of its own colour, rounded ends, 2px gaps. A provisional pillar ends on a white dot. The centre holds the score in big bold Outfit (or « 3/9 évalués » until every factor is rated).
- **Pillar rows:** name and status, then the percentage in a pill of the pillar colour. The pill is outlined while provisional and grey fill when not rated.
- **Account table** (`.mtab`): the last card of Vie. While locked it is a single row with a lock icon in a fill circle. Unlocked, it shows:
  - the month between two 44px fill circles;
  - « Sur le compte », the big figure (large-title, tabular): the opening balance plus every row ticked « Passé », so it can be checked against the bank app. Until an opening balance exists, a footnote « Sans solde de départ » and a link « Recaler sur ta banque » sit under it;
  - « Fin <mois> : X », second, in body text: the opening balance plus every row dated up to the end of the shown month;
  - up to two pills: a danger-outlined « −X € en retard » for rows dated before today and not ticked, then an ink-outlined « −X € à venir » for the rest not yet ticked. Outlined means not yet happened, as with provisional pillar pills. Both give way to a grey « Tout est passé »;
  - the ink pill « Nouvelle opération », above the table so it never drifts down as the month fills;
  - when two days or more hold rows, a small fill pill at the right, with an up-down arrow icon, reads « Plus anciens d'abord » or « Plus récents d'abord » and flips the days' order on a tap (oldest first by default, kept);
  - the table itself, as a CSS subgrid: one rounded fill block per day, titled with the full date (« Samedi 5 décembre »), holding that day's rows: name, one signed amount (« +2 150,00 » in semibold for income, « −720,00 » in regular for spending), and a 26px checkbox for « Passé » in a 44px column. The columns read Nom / Montant / Passé. The column labels sit once above the blocks, and every block shares the same columns, so figures line up from day to day.
  - The header row only shows when the month has rows.
  - « Réorganiser » (a card header pill, shown when a day of the month holds two rows or more) swaps each « Passé » box for a grip on days with several rows. A row moves only inside its day block; days follow the chosen date order, never a manual one. « Verrouiller » hides while reordering, and below 360px it shrinks to a 44px-wide lock icon (44px tall through its hit area). Changing the month or locking ends the mode; changing a row's date drops its place.
  - A habitual row carries a 14px secondary repeat icon after its name.
  - Settings close the card as a plain group: « Rester ouvert 5 min » switch (on by default), « Empreinte » switch (only where the device offers it), « Recaler sur ta banque » (shows the stored opening balance), « Changer le code ».
  - Coming back to Vie while the Compte is open, and unlocking it, both scroll to the card header.
  - Names are hyphenated in French and stop at two lines with an ellipsis; the full name lives in the sheet and in the row's spoken label. The whole row opens the edit sheet, whose amount and date fields are wide enough to read back a figure like « 12 450,00 ».
- **Operation sheet:** titled « Nouvelle opération » or « Opération » (never the row's name). A Dépense / Rentrée segmented control (Dépense first), then Montant (focused; Enter goes to Nom), Nom (Enter saves), Date, Passé (« Apparaît déjà sur ton compte bancaire »). « Enregistrer » sticks to the bottom of the sheet so it stays above the keyboard. One amount fills the Gain or the Perte column. A last switch, « Habituelle », copies the row into every later month up to November 2027, not ticked. Editing a habitual row updates the later rows not yet passées, and switching it off removes them; both with an undo toast. One-off rows offer « Copier en <mois suivant> » instead. While Compte is open, the « + » quick add gains a third segment, « Opération », selected by default; text typed as a task or an idea carries over as the name.
- **Recalibration sheet** (« Recaler sur ta banque »): one amount, « Sur ton compte », what the bank app shows, plus an « À découvert » switch for a negative balance. The app subtracts the rows ticked « Passé » to store the opening balance, so the big figure then equals the bank. Saving and « Retirer le solde de départ » both offer an undo toast.
- **Code pad** (`.pin`): six 14px dots, then a 3×4 grid of 72px fill circles; the erase key is a drawn icon on no fill. Typing updates only the dots and the message, so the key keeps its focus. A wrong code turns the dots red, shakes them (no shake under reduced motion) and says « Code incorrect ». No lock-out and no vibration: the code is a curtain, and « Code oublié ? » replaces it anyway. With the fingerprint on, the system prompt opens with the pad, and the empty bottom-left cell becomes a fingerprint key to ask again.

## Motion

- **Curves:** one strong ease-out (`--ease-out`, `cubic-bezier(.16,1,.3,1)`) for anything that enters, leaves or moves; never `ease-in`. Durations: 100ms press, 180ms state change, 250ms movement; only rare moments (a day closed, the wheel's first draw) run longer.
- **Press:** every pressable thing answers on touch-down: buttons, chips, set circles, card header actions and the rest bar's keys shrink to `scale(.97)` for 100ms; text links in sheet bars dim; rows darken. A check mark grows from `scale(.8)` with a fade. Control labels are not selectable and never open the long-press callout; content text stays selectable.
- **Arrivals:** a tab switch fades the new view in over 160ms (opacity only, content never waits). Content opened by a toggle (« Voir les dates », « Autre programme… ») rises 4px and fades in over 250ms, 40ms apart. A set circle just ticked grows from 85 % in 180ms and draws its tick. A rest or work bar ended by « Stop », « OK » or its timeout slides 8px down and fades in 150ms; its switch to lemon at zero cross-fades in 180ms. With reduced motion, only the fades remain.
- **Sheets:** a spring that follows the finger, can be caught mid-way, and closes on a flick.
- **Lists:** rows glide to their new place (FLIP, 280ms) and new rows fade in. Ticking a task draws its strike once, then the row moves; the strike is never replayed.
- **Reduced motion:** movement goes, fades and colour changes stay (sheets and the long-press menu fade).

## Do's and Don'ts

### Do:
- Let the page's lead block take the lemon card; keep long lists on white except À faire.
- Use ink for the one primary action of a view.
- Keep corners large and consistent; use pills for anything tappable that is not a row.

### Don't:
- Don't bring back dark plaques, hairline signage frames or square shapes.
- Don't put a primary action in blue or lemon.
- Don't use a pillar colour outside its pillar.
- Don't add gradients, glass or blur.
