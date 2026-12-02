# Suivi de vie — UI system (MASTER)

> **Visual world replaced on 2026-12-02 (« Cartes »: rounded stacked cards, lemon, blue, ink, Outfit).** Colours, type, shape and the card stack are documented in `/DESIGN.md`, derived from the shipped CSS; where this file still names older values (warm paper, indigo, glass tab bar, SF/Inter, the « Ligne » plaque), `DESIGN.md` wins. Component behaviour, gestures, copy and input rules below remain current.

Source of truth for every screen of the app. Page files in `pages/` may override a rule for one screen only; none exist yet.
Implementation: the `:root` block at the top of the `<style>` in `suivi-de-vie.html` (mirrored in `system.css`).
Product context and binding decisions: `PRODUCT.md`.

## 1. Principles

1. **Native idiom.** iOS gestures and behaviours (bottom sheets, tabs, long-press menu with a fiche alternative, Android back closes sheets); the look is the « Cartes » world in `/DESIGN.md`. Light mode only, by the owner's decision.
2. **Capture first.** Adding a task or an idea is reachable in one tap from every screen (inline row on Aujourd'hui, "+" everywhere).
3. **Forgiving.** Every destructive or bulk action is undoable for 5 s through the toast. No confirmation dialogs.
4. **One-handed.** Primary actions sit in the thumb zone. Every target is 44 px or larger, even when the drawn mark is smaller.
5. **Calm recognition.** Motion confirms an action and never decorates. Completion moments scale with rarity: task < day < week.

## 2. Token architecture

Three layers. **Components read layers 2 and 3 only.** A raw hex, px colour or duration inside a component rule is a defect.

| Layer | Purpose | Examples |
|---|---|---|
| 1 · Primitive | Raw palette and scales | `--gray-600`, `--indigo-500`, `--sp-4`, `--r-md`, `--fs-body`, `--dur-base` |
| 2 · Semantic | Roles | `--text-secondary`, `--surface`, `--tint`, `--danger-text`, `--cat-perso` |
| 3 · Component | Per-component settings | `--cell-pad-y`, `--btn-h`, `--chip-h`, `--dockh`, `--sheet-radius` |

### 2.1 Colour roles (text pairs measured on `--surface #fffdfa` / `--bg #f2ede7`)

Identity: **Éphéméride** — warm paper neutrals (brown-grey hue, never cream-yellow) under the unchanged iOS indigo tint. Structure, type and components stay iOS.

| Role | Value | Use | Contrast |
|---|---|---|---|
| `--text` | #211d1a | Primary text | 16.5:1 / 14.4:1 |
| `--text-secondary` | #665e57 | Dates, subtitles, footnotes, counts | 6.3:1 / 5.5:1 |
| `--text-placeholder` | #776e66 | Placeholders on `--surface` only | 4.9:1 |
| `--text-placeholder-on-fill` | #665e57 | Search placeholder on fill over `--bg` | 4.7:1 (#6a625b measured 4.4:1) |
| `--control-border` | #8f867c | Checkbox ring, chevrons | 3.5:1 / 3.1:1 (non-text) |
| `--tint` | #5856d6 | Actions, selection, links, focus ring, the day numeral | 5.6:1 / 4.9:1 |
| `--danger-text` | #d70015 | "en retard", "Supprimer", errors | 5.3:1 / 4.6:1 |
| `--success-strong` | #1f7a35 | "Journée bouclée", planned-session ring, white-on-green button | 5.4:1 |
| `--success-text` | #1f7a35 | Session meta line | 5.4:1 |
| `--warning-text` | #ad4500 | "!" priority, pin, offline cloud | 5.7:1 / 5.0:1 |
| `--danger` / `--success` / `--warning` | iOS system red / green / orange | **Fills only**, never text | — |
| `--cat-perso` / `--cat-relations` / `--cat-pro` / `--cat-cadre` | green / pink / cyan / purple | Wheel-of-life rings, legend dots and factor sliders only | decorative |
| `--surface`, `--surface-hover`, `--surface-pressed` | #fffdfa, #f8f4ef, #e9e2d9 | Cell states | — |
| `--fill`, `--fill-strong` | warm grey rgba(120,104,88) 12 % / 20 % | Controls, tracks, chips | — |
| `--separator` | rgba(70,55,40,.18) | Hairlines (0.5 px), the sheet's perforation | — |

**Rule:** colour never carries meaning alone. "En retard" is written in words, priority shows "!", and each ring has a legend row with its values.

### 2.2 Spacing — 4-pt scale

`--sp-1 4 · --sp-2 8 · --sp-3 12 · --sp-4 16 · --sp-5 20 · --sp-6 24 · --sp-8 32 · --sp-10 40`, plus the optical half-steps `--sp-0-5 2` and `--sp-1-5 6`.

| Relationship | Token |
|---|---|
| Inside a cell (icon ↔ text) | `--sp-3` |
| Cell padding | `--cell-pad-y 12` / `--cell-pad-x 16` |
| Page gutter | `--gutter` = max(16, safe-area) |
| Between related groups | `--sp-3`–`--sp-4` |
| Before a section header | `--section-gap 24` |
| Before a reference section (Programme) | `--section-gap-lg 40` |

Legacy values kept deliberately: 10 px for the dock gap and the seg-control padding, 14 px for chip x-padding and the toast gap. Each is a component constant; do not reuse them elsewhere.

### 2.3 Type — iOS text styles, in rem

Sizes are in rem so the browser and system text-size settings scale them.

| Style | Size | Use |
|---|---|---|
| Large title | 2.125rem (34) bold, −0.025em | Screen title |
| Title 2 | 1.375rem (22) bold | Session title |
| Title 3 | 1.25rem (20) bold | Section header (`.hdr`), legend value |
| Body / Headline | 1.0625rem (17) regular / semibold | Rows, inputs, buttons |
| Subhead | 0.9375rem (15) | Secondary lines, chips, counters, toast |
| Footnote | 0.8125rem (13) | Date line, footers, seg labels, week letters |
| Caption 1 | 0.75rem (12) | Exercise field labels |
| Caption 2 | 0.6875rem (11) | Tab labels (floor: nothing smaller) |

Weights: 400 body · 500 labels · 600 emphasis · 700 titles. Numbers that change or align use `tabular-nums`.

### 2.4 Shape, elevation, layers

- **Radius:** `--r-xs 7` (seg thumb) · `--r-sm 10` (search, focus, segmented control) · `--r-md 14` (groups, buttons) · `--r-lg 22` (sheet) · `--r-full` (chips, pills, dock).
- **Elevation:** `--shadow-control` (seg thumb) · `--shadow-knob` (slider) · `--shadow-float` (glass dock) · `--shadow-sheet` · `--shadow-card` (the day sheet only). Shadows only mark something that floats.
- **Glass** (`backdrop-filter`) is reserved for UI floating over scrolling content: the dock, the collapsing nav bar, the toast and the sticky session action. Each falls back to an opaque surface under `prefers-reduced-transparency`.
- **z-index ladder:** raised 1 · sticky 2 · navbar 15 · dock 20 · scrim 30 · sheet 31 · toast 40. No other values.

### 2.5 Motion

| Token | Value | Use |
|---|---|---|
| `--dur-press` | 100 ms | Press scale, slider knob |
| `--dur-fast` | 180 ms | Colour/opacity state changes, check fill |
| `--dur-base` | 250 ms | Seg thumb, switch, strike-through, counter tick |
| `--dur-slow` | 420 ms | "Journée bouclée" arrival |
| `--dur-draw` | 600 ms | Ring draw, first opening of Vie per session only, rings staggered 50 ms outside-in |
| `--ease-out` | cubic-bezier(.16,1,.3,1) | Arrivals (thumb, toast, check glyph) |
| `--ease-standard` | cubic-bezier(.2,.8,.2,1) | Everything else |

Sheets use a JS spring (damping 1, response 0.32–0.38 s; damping 0.8 only after a flick) that hands off finger velocity. No overshoot curves in CSS. Under `prefers-reduced-motion` (followed live), movement is removed and fades stay: sheets fade in 150 ms, the counter fades, transitions keep only opacity and colour.

List motion: a completed task is struck through in place (250 ms) before the list re-renders; rows that change place glide there (FLIP, transform, 280 ms `--ease-out`); a swiped-away row closes its height in 200 ms; a restored row fades in. The day progress bar moves with `transform` (300 ms) from its previous value. Press depth: 0.94–0.97. Sheets can also be dragged down from their content when it is scrolled to the top.

## 3. Components

| Component | Class | Rules |
|---|---|---|
| Day sheet (signature) | `.eph` | Aujourd'hui only. Surface card, `--r-lg`, dotted perforation on the top edge. Weekday (subhead semibold, tint), day numeral (4.5rem bold, tracking −0.04em, tint; 3.75rem ≤ 360 px; 3rem beside the weekday in landscape), month + year (body, secondary). The `<h1>` reads « Aujourd'hui, mardi 1 décembre 2026 » to screen readers. Data button top right. Holds `.dayprog`, then `.ephnote` when a backup is due: « Dernière sauvegarde il y a N jours » or « Aucune sauvegarde pour l'instant », with a « Sauvegarder » link (44 px). On Sundays, while the wheel has not been rated or confirmed since Monday, a « Point de la semaine sur ta roue · Évaluer » line sits above it (`.ephnote` lines stack with one hairline between them). Other tabs keep `.lt`. |
| Séance du jour / Chaque jour | `dailyRow` in `.group` | Aujourd'hui, between the add field and « À faire ». « Séance du jour » holds today's sport session alone; « Chaque jour » holds items that come back every day (sorted by time), ticked per day and reset at midnight. Plain header, no button. Rows are single-line (`.task.daily`), the time right-aligned in `.dtime` (tabular). Empty state points to the « Tous les jours » chip. Created with that chip; fiche: text, time, « Retirer du quotidien ». Counted in the day sheet's progress. |
| Time chip | `timeChip` + `.tp` | « Heure… » chip (`aria-controls`, `aria-expanded`) opens an in-place picker under the chips (no native dialog, so no « Effacer »). First four presets, sorted (next round hour, 12:00, 18:00, 20:00; one tap sets the time), « Autre heure… » and « Annuler ». « Autre heure… » shows the full picker: value (« --:-- » until chosen), 6×4 hour grid, 6×2 five-minute grid, « Annuler » and « Définir » (disabled until an hour is chosen). Focus enters the picker on open; Escape closes it (not the sheet) and returns focus to the chip. Shows « 14:30 » when set, followed by « Sans heure » to clear. Picking a time on an undated task dates it today. Row meta: « Aujourd'hui · 14:30 ». |
| Large title | `.lt` | Date line (footnote, secondary) above title. Data button on the right, 44 px hit area: cloud (synced), phone (local only; the backup reminder lives in the day sheet's `.ephnote`, not on the icon), crossed cloud (sync failed). It opens the « Tes données » sheet. |
| Section header | `.hdr` (`role=heading aria-level=2`) / `.hdr2` | Title 3 with optional count on the right (subhead secondary), hidden at 0. `.hdr2` is a quiet sub-label (date groups, pinned ideas); `.hdr2.sect` opens a new section (24 px above). With pinned ideas, the rest reads « Autres idées ». |
| Grouped list | `.group` > `.cell` | White, `--r-md`, hairline separators inset 16 px. Single-line cells are 48 px or taller. The whole row is the tap target (`.rowbtn`). |
| List row + long press | `.sw` > `.fg`, `.ctx` | No swipe actions. A tap opens the fiche; a 450 ms press (or Android's contextmenu, or a right click) opens a menu anchored under the row (above it near the dock): « Modifier », « Supprimer » (danger, undo toast), plus « Épingler / Désépingler » on ideas. The row tints to `--surface-pressed`; tap outside, scroll or Escape closes; arrow keys move between items. Pressing the checkbox never opens the menu. |
| Checkbox | `.chk` | 24 px drawn, 44 px hit. Tint when on. Completion draws the strike-through over 250 ms. |
| Task status | `.seg[data-seg=est]` | The task sheet shows one segmented control « À faire / En cours / Faite » (no two independent switches). |
| Segmented control | `.seg` | `role=group`, buttons with `aria-pressed`. 37 px tall. The thumb slides with `--ease-out`. |
| Chip | `.chip` | 36 px tall, full radius. "On" = tint fill and white text. A date chip overlays a native date input; its focus ring goes on the chip. Capture chips sit in two wrapping rows (`.chips.cstack` > `.crow`, `role=group`): « Quand » (Aujourd'hui, Demain, Date…, Tous les jours, Sans date) then « Options » (Heure…, ! Prioritaire). Same rows in the inline field, the quick add and the fiche. |
| Button | `.btn` | One primary per screen, 50 px, `--r-md`. `.done` = success-strong, with `aria-pressed` (no longer used by the session). `.dis` = 40 % opacity and no pointer events. Capture sheets put their single primary button at the bottom, after the fields. |
| Link button | `.link` | Sheet bar actions, 44 px tall. Right action is semibold. |
| Switch | `.switch` | iOS 51×31. Green when on. `role=switch`. |
| Sheet | `.sheet` | Grabber, then bar (Annuler or Fermer / title / optional action). Spring in, drag or Android back to dismiss. Scrim 28 %. **Every dismissal keeps the edits** (drag, scrim, back, Escape, OK); only « Annuler » reverts, then toasts « Modifications annulées · Rétablir ». The quick-add sheet keeps an unsent text as a draft for the next « + ». Focus returns to the control that opened the sheet. The scrim absorbs taps for 250 ms after closing, so a double tap cannot land on the tab bar. |
| Toast | `.toast` | Dark glass, `--r-lg`, above the dock, `role=status`. Never wider than the screen minus the gutters; wraps to two lines; action button 44 px tall. While a sheet is open it moves to the top of the screen so it never covers the sheet. 1.8 s, or 5 s with an action (« Annuler », « Rétablir », « Sauvegarder »). Stays while touched or hovered, then 2.5 s. Never steals focus. |
| Dock | `.dock` | 4 labelled tabs on a full-width bar of their own; the « + » (long press: new idea) floats above its right end. Content padding and the toast clear both rows; the « + » steps aside (`.aside`, fades) while it covers a page-level primary button or a picker action, and while a time picker is open (`body.tp-on`); Sport's anchored « Marquer comme faite » shares the « + » row and stops short of it. Tab labels never go below 11 px; under 360 px the first column widens (1.3fr) to fit « Aujourd'hui ». `aria-current="page"` on the active tab. |
| Sport plan | `sdays()`, `planDay`, `.sesssub`, `.sesswhere`, `.runlog`, `.runf` | 16-week 10 km plan generated from `S.sport.plan.start` (a Monday); the week shape matches the old editable week, so the strip, streak and Aujourd'hui row are unchanged. Session card: title, subtitle (« Course · 40 min », « · semaine allégée »), a « Salle · Maison » segmented control on renfo days (per date, `S.sport.where`), exercises or run steps (`.exl`, value right: « 4 × 5 », « 10 min », « × 6 »), a coaching note (`.sessnote`). Marking a run done opens « Temps et distance » (minutes, seconds, km, live pace); the card then ends on `.runlog` « 5,1 km en 30:00 · 5:53/km · Modifier ». Renfo cards add a `.runlog` line « Charges à noter / Charges notées : n sur m » opening « Charges · Renfo X »: one working load (kg, quarter-kilo steps) per exercise and date in `S.sport.lifts`, footing and finisher excluded; each row shows the prescription and « dernière : 60 kg », which is also the placeholder; the card shows the day's load after the prescription. Like every sheet, any dismissal keeps the entries. Main lifts (squat, Romanian deadlift, bench, dumbbell press, barbell row) get a target load: « Tes maxima » stores an estimated max (Epley, from one recent set of 1–12 reps); the target is the 2-in-reserve load × a weekly factor (≈ 75 % of max in S1 to ≈ 84 % in S14, ≈ 65 % in light weeks), rounded to 2.5 kg (1 kg for dumbbells), and never below the last clean load + one step outside light weeks. A « Série ratée » toggle keeps the load next time, and two missed sessions in a row drop it by 10 %. A clean logged load that implies a higher max raises it. Cards show « · cible 60 kg » until the day's load is logged. Tests (30 min, 5 km, 10 km) set the 10 km pace (Riegel 1.06), shown in each run's note. Sport lists the week of the plan as rows that open the session sheet. A no-break space precedes « ; » and « : » in generated text. |
| Session action | `.sessact.anchored` / `.sessok` | Today's « Marquer comme faite » is fixed just above the tab bar on Sport (thumb reach); a `.sessgap` keeps the last row clear; hidden while typing. Once done (no bar, no gap), the button leaves: the card (and the session sheet) ends on `.sessok`, « ✓ Séance faite » in success-strong with a quiet « Remettre à faire » link, so a stray tap cannot undo it. |
| Progress | `.dayprog` / `.segs` / `.track` | One 6 px segment per planned item (`.segs`, up to 12), tint when done, all success when the day is closed. Over 12 items: the continuous `.track`. Counter in subhead with a semibold numeral. |
| Week strip | `.week` / `.wd` | Exposed as a list with visually hidden full labels. Today is ringed in tint, planned days have a green ring, done days a green fill with a check. |
| Rings | `.ring` | Wheel of life: four fixed pillars, outside in: Vie personnelle et bien-être, Relations et entourage, Vie professionnelle et matérielle, Épanouissement et cadre de vie. Current level only (no target). A pillar is the mean of its factors (2, 3, 2 and 2, each 0–100). Centre = score global, the mean of the four pillars (100 % when every ring is full). A pillar row opens a sheet with one slider per factor; changes apply live. "À travailler" lists the three lowest rated factors under 100 %, only once 5 or more factors are rated. A pillar with unrated factors draws its arc at 45 % opacity, and its row reads « Provisoire · k sur n facteurs » with the value in regular secondary text (`.trail.prov`). While factors remain unrated, the evaluation button and its footnote lead the page, above the wheel. Values migrated from the old circle carry `mig` and read « Reprise de l'ancien cercle, à confirmer » until touched or passed in the guided flow. The guided sheet shows « Pilier k sur 4 »; its button reads « Passer ce pilier » until the pillar is fully rated, then « Suivant : X » / « Terminer », and the flow ends on the wheel with the score in the toast. A tap on an unrated slider at its resting value records that value. A factor is « Pas encore évalué » until its slider is touched (no invented default): the centre shows « — » and « N sur 9 évalués » until all nine are rated, and unrated sliders carry `.unset` (ringed knob, « À évaluer »). « Évaluer mes 9 facteurs » opens a guided sheet that walks the unrated pillars (« Suivant : X », then « Terminer »). A footer gives « Dernière mise à jour … ». The Sunday review (`pillarSheet(id,'review')`) walks all four pillars prefilled (« Point de la semaine · pilier k sur 4 »); passing a pillar confirms it, and « Rien n'a changé » (`.cell.more`, shown once all nine are rated) confirms the whole wheel. No history is kept. |
| Data sheet | « Tes données » | Where the data lives, « Exporter une sauvegarde » (JSON via the Android share sheet, else a download), last backup date, « Restaurer une sauvegarde… » (validated, replaces everything, undoable from the toast). « Réessayer la synchronisation » only when a backend exists and failed. A weekly reminder (« Aucune sauvegarde depuis N jours ») appears 2.6 s after a capture, never at launch. |

## 4. Interaction rules

- Feedback on press within 100 ms (`:active` scale or `--surface-pressed`).
- Haptics: 8 ms tick for a completed item; the `[10,70,22]` pattern only when the day or the week closes.
- Undo instead of confirm. The toast offers "Annuler" for 5 s after delete, clear, postpone, session done/undone and restore.
- Closing never loses work: sheets commit on dismissal, the quick add keeps a draft, an emptied text keeps the previous one.
- Back gesture: every sheet pushes a history entry, so Android back closes the sheet, not the app.
- Keyboard: sheets and the toast sit above the on-screen keyboard (`interactive-widget=resizes-content`, with a `visualViewport` fallback that sets `--kb` and `--vvh`); the tab bar hides while a text field has focus on a touch screen.
- Inputs: 17 px (no iOS zoom). Enter submits single-line captures; ideas keep Enter for new lines.
- Empty states say what is missing and what to do next, in one line.
- Entry points: the icon shortcuts open the quick add on Tâche (due today) or Idée (`?new=task|note`); Android's share sheet opens it on Idée with title, text and link prefilled, duplicates removed (`?title&text&url`). The query is dropped at once so a reload does not reopen it.
- A new day re-renders the app when it returns to the foreground or stays open across midnight.
- Quick add (« + »): Tâche / Idée first, then text, then one summary chip (« Aujourd'hui · Modifier ») that opens the full chip rows on demand, so capture is text plus Enter. Due date defaults to today only when opened from Aujourd'hui; elsewhere « Sans date ».
- Fiche: « Prioritaire » is a chip in the Options row, beside the time.

## 5. Copy

French, informal "tu", sentence case. Controls name their action ("Marquer comme faite", "Ajouter la tâche"). Counts are written as text ("3 sur 5 terminées"). No exclamation marks, except the "!" that marks priority.

## 6. Do / Don't

| Do | Don't |
|---|---|
| Add a semantic token when a new role appears | Put a raw hex, rgba or ms value in a component rule |
| Use `--danger-text` for red words | Use `--danger` (#ff3b30) for text: 3.5:1 |
| Space on the 4-pt scale | Invent 13 / 18 / 26 px gaps |
| Give a new action a sheet path as well as a gesture | Ship a swipe-only or hover-only action |
| Keep one primary button per screen | Add a second filled button beside it |
| Celebrate rare milestones only | Animate routine taps beyond the check and strike |
| Keep the warm neutrals brown-grey | Drift to cream, beige-yellow or a second accent hue |
| Keep the day sheet to Aujourd'hui | Repeat the giant numeral on other tabs |

## 7. Accessibility checklist (verified at system level)

- [x] Text ≥ 4.5:1, non-text controls ≥ 3:1 (table 2.1)
- [x] Visible 2 px tint focus ring; inset on rows and tabs; on the container for text fields, search and hidden date inputs (never clipped)
- [x] Targets ≥ 44 px (rows, checks, chips 36 px tall within 8 px gaps, links, cloud)
- [x] Reduced motion, reduced transparency and increased contrast media queries
- [x] Colour never alone (late, priority, rings, week)
- [x] Live regions: counter (`role=status`) and toast
- [ ] Not yet verified with TalkBack on a device

## Input safety (critique 2026-12-02)

- Number fields never show a value-like placeholder: an empty field reads « — ». A suggested value is a one-tap chip (« Fait : 55 kg », `data-fill`) that fills the field and shows pressed.
- Errors sit under the field (`.ferr`, `aria-describedby`, `aria-invalid`, 2 px danger inset), never only in a toast. « Enregistrer » refuses and focuses the first wrong field; any other dismissal keeps the stored values and says how many entries it ignored.
- An invalid entry never erases a stored value. Bodyweight and band moves (`NOLOAD`) take no load field.
- A past date in a date chip shows as a date (« lun. 30 nov. »), never « Hier », so it cannot read as a preset. The time picker closes with « Fermer ».
- Empty Sport offers one start (the 10 km plan); presets and the editable « Semaine type » wait behind « Autre programme… ».
