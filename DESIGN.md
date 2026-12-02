---
name: Suivi de vie
description: A personal daily app (tasks, sport programme, wheel of life, ideas) drawn as French transit signage, where the day is a line and each planned thing is a station.
colors:
  signage-blue: "#1f5bd8"
  signage-blue-on-dark: "#a9c2ff"
  bleu-nuit-plaque: "#0b2545"
  plaque-text: "#ffffff"
  plaque-text-secondary: "#c9d3e3"
  plaque-rule: "rgba(255,255,255,.5)"
  plaque-separator: "rgba(255,255,255,.16)"
  plaque-fill: "rgba(255,255,255,.12)"
  plaque-warning: "#ffb35c"
  line-1-green: "#007852"
  line-2-magenta: "#c04191"
  line-3-orange: "#c84a05"
  line-4-purple: "#62259d"
  steel-ground: "#eef1f5"
  cell-white: "#ffffff"
  steel-hover: "#f6f8fa"
  steel-pressed: "#e3e8ef"
  ink-bleu-nuit: "#0e1b2c"
  steel-secondary: "#4b5668"
  steel-placeholder: "#5d6778"
  steel-control-border: "#7d8796"
  hairline: "rgba(14,27,44,.1)"
  fill: "rgba(14,27,44,.06)"
  fill-strong: "rgba(14,27,44,.11)"
  faint: "rgba(14,27,44,.28)"
  danger-fill: "#e4002b"
  danger-text: "#c8102e"
  warning-fill: "#ff8c1a"
  warning-text: "#ad4500"
  switch-green: "#13a06a"
  scrim: "rgba(0,0,0,.28)"
typography:
  display:
    fontFamily: "Fira Sans, system-ui, -apple-system, sans-serif"
    fontSize: "4.5rem"
    fontWeight: 600
    lineHeight: 0.92
    letterSpacing: "-0.02em"
    fontFeature: "\"lnum\", \"tnum\""
  headline:
    fontFamily: "Fira Sans, system-ui, -apple-system, sans-serif"
    fontSize: "2.125rem"
    fontWeight: 600
    lineHeight: 1.206
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Fira Sans, system-ui, -apple-system, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 600
    lineHeight: 1.273
    letterSpacing: "-0.01em"
  title-section:
    fontFamily: "Fira Sans, system-ui, -apple-system, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Fira Sans, system-ui, -apple-system, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.29
    letterSpacing: "0em"
  subhead:
    fontFamily: "Fira Sans, system-ui, -apple-system, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.33
  footnote:
    fontFamily: "Fira Sans, system-ui, -apple-system, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.38
    letterSpacing: "0.005em"
  label-caps:
    fontFamily: "Fira Sans, system-ui, -apple-system, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 600
    lineHeight: 1.38
    letterSpacing: "0.08em"
  caption:
    fontFamily: "Fira Sans, system-ui, -apple-system, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 400
  tab-label:
    fontFamily: "Fira Sans, system-ui, -apple-system, sans-serif"
    fontSize: "0.6875rem"
    fontWeight: 500
    letterSpacing: "0.005em"
  display-compact:
    fontFamily: "Fira Sans, system-ui, -apple-system, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 600
    lineHeight: 0.92
  display-landscape:
    fontFamily: "Fira Sans, system-ui, -apple-system, sans-serif"
    fontSize: "3rem"
    fontWeight: 600
    lineHeight: 0.92
  headline-compact:
    fontFamily: "Fira Sans, system-ui, -apple-system, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 600
    lineHeight: 1.206
  headline-landscape:
    fontFamily: "Fira Sans, system-ui, -apple-system, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 600
    lineHeight: 1.206
rounded:
  xs: "7px"
  sm: "10px"
  md: "14px"
  lg: "22px"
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
  button-primary:
    backgroundColor: "{colors.signage-blue}"
    textColor: "{colors.cell-white}"
    typography: "{typography.body}"
    rounded: "{rounded.md}"
    height: "50px"
    width: "100%"
  button-done:
    backgroundColor: "{colors.bleu-nuit-plaque}"
    textColor: "{colors.plaque-text}"
    rounded: "{rounded.md}"
    height: "50px"
  button-ghost:
    backgroundColor: "{colors.fill}"
    textColor: "{colors.signage-blue}"
    rounded: "{rounded.md}"
    height: "50px"
  title-plaque:
    backgroundColor: "{colors.bleu-nuit-plaque}"
    textColor: "{colors.plaque-text}"
    typography: "{typography.headline}"
    rounded: "{rounded.md}"
    padding: "16px 16px 16px 20px"
  day-plaque:
    backgroundColor: "{colors.bleu-nuit-plaque}"
    textColor: "{colors.plaque-text}"
    typography: "{typography.display}"
    rounded: "{rounded.md}"
    padding: "20px 20px 16px"
  list-group:
    backgroundColor: "{colors.cell-white}"
    textColor: "{colors.ink-bleu-nuit}"
    rounded: "{rounded.md}"
  cell:
    backgroundColor: "{colors.cell-white}"
    textColor: "{colors.ink-bleu-nuit}"
    typography: "{typography.body}"
    padding: "12px 16px"
    height: "48px"
  chip:
    backgroundColor: "{colors.fill}"
    textColor: "{colors.ink-bleu-nuit}"
    typography: "{typography.subhead}"
    rounded: "{rounded.full}"
    padding: "8px 14px"
    height: "36px"
  chip-selected:
    backgroundColor: "{colors.signage-blue}"
    textColor: "{colors.cell-white}"
    rounded: "{rounded.full}"
  segmented-thumb:
    backgroundColor: "{colors.bleu-nuit-plaque}"
    textColor: "{colors.plaque-text}"
    rounded: "{rounded.xs}"
  checkbox:
    backgroundColor: "{colors.cell-white}"
    rounded: "{rounded.full}"
    size: "24px"
  checkbox-done:
    backgroundColor: "{colors.bleu-nuit-plaque}"
    textColor: "{colors.plaque-text}"
    rounded: "{rounded.full}"
    size: "24px"
  pillar-pastille:
    textColor: "{colors.plaque-text}"
    typography: "{typography.caption}"
    rounded: "{rounded.full}"
    size: "22px"
  tab-bar:
    backgroundColor: "{colors.cell-white}"
    rounded: "{rounded.full}"
    padding: "4px"
  tab-active:
    backgroundColor: "{colors.bleu-nuit-plaque}"
    textColor: "{colors.plaque-text}"
    typography: "{typography.tab-label}"
    rounded: "{rounded.full}"
  quick-add:
    backgroundColor: "{colors.signage-blue}"
    textColor: "{colors.cell-white}"
    rounded: "{rounded.full}"
    size: "58px"
  ok-bar:
    backgroundColor: "{colors.bleu-nuit-plaque}"
    textColor: "{colors.plaque-text}"
    rounded: "{rounded.md}"
    height: "58px"
  sheet:
    backgroundColor: "{colors.steel-ground}"
    rounded: "{rounded.lg}"
  toast:
    backgroundColor: "{colors.bleu-nuit-plaque}"
    textColor: "{colors.cell-white}"
    typography: "{typography.subhead}"
    rounded: "{rounded.lg}"
    padding: "12px 12px 12px 18px"
  text-field:
    backgroundColor: "{colors.cell-white}"
    textColor: "{colors.ink-bleu-nuit}"
    typography: "{typography.body}"
    padding: "12px 16px"
  search-field:
    backgroundColor: "{colors.fill}"
    textColor: "{colors.ink-bleu-nuit}"
    rounded: "{rounded.sm}"
    padding: "8px 10px"
---

# Design System: Suivi de vie

## Overview

**Creative North Star: "La Ligne"**

The day is a line you travel and each planned thing is a station on it. The system borrows the language of French transit wayfinding: a cool steel ground, white cells like the panels of a station wall, an enamel plaque in bleu nuit with a fine white inner rule, one signage blue for everything you can touch, and four line colours shown as round pastilles. It is a personal daily app (tasks, sport programme, wheel of life, ideas) for one owner, in French, on an Android phone, used with one hand; the look is quiet and exact rather than decorative.

Density is that of a grouped settings list: one centred 560px column, white groups on steel, 48px rows, a solid dock at the bottom with a quick-add « + » above it. Everything that carries state is drawn as a line with stations: the day's tasks on the plaque, the week of sessions, a 16-week plan, the duration of a run, the checkboxes running down a list, the pillars of the wheel. Travelled or done is always bleu nuit; what is next is ringed in signage blue; what is ahead is an empty station.

This world replaced an earlier warm-paper, indigo, iOS-glass world. It rejects cream grounds, glass docks and translucent blur, and it is light-only.

**Key Characteristics:**
- Steel ground, white cells, ink in bleu nuit; never cream, never pure black.
- The bleu nuit plaque with a 1px white rule inset 5px is the one heavy surface.
- Signage blue means "touch this"; bleu nuit means "travelled, done, current place".
- Four pillar line colours, each only on its own pillar.
- Fira Sans throughout, self-hosted at 400 / 500 / 600.
- One 1px hairline system for every separator.
- State changes in place; the line never reorders.

## Colors

A cool, near-monochrome steel-and-navy palette with one signage blue and four line colours reserved for the pillars.

### Primary
- **Signage Blue** (signage-blue): everything interactive and nothing else: primary buttons, links, header actions, the quick-add « + », the inline « + » station, selected chips and time slots, the caret, the focus ring, the "today" ring on the week strip and the current station of the 16-week plan.
- **Signage Blue on Dark** (signage-blue-on-dark): the same role on the plaque and on bleu nuit bars: the ring around the next station of the day's line, links inside the plaque, undo actions in the toast and the ok bar.

### Secondary
- **Bleu Nuit Plaque** (bleu-nuit-plaque): the enamel plaque (page titles, the day plaque), the active tab pill, the segmented-control thumb, the toast, the ok bar, and every "done" mark: filled checkboxes, done week stations, travelled plan stations, the work segments of a run bar, the « Séance faite » button state.
- **Plaque White** (plaque-text) and **Plaque Mist** (plaque-text-secondary): primary and secondary text on bleu nuit. The inner rule, separator and fill on the plaque are white at 50%, 16% and 12%.

### Tertiary
- **Line 1 Green** (line-1-green), **Line 2 Magenta** (line-2-magenta), **Line 3 Orange** (line-3-orange), **Line 4 Purple** (line-4-purple): the four wheel-of-life pillars, in that fixed order. They appear as the round numbered pastille beside a pillar, as that pillar's ring and end station on the wheel, and as the fill of its sliders. Nowhere else.

### Neutral
- **Steel Ground** (steel-ground): the page and sheet background, and the browser theme colour.
- **Cell White** (cell-white): list groups, cells, the dock, context menus.
- **Steel Hover / Steel Pressed** (steel-hover, steel-pressed): pointer hover and touch press on rows.
- **Ink Bleu Nuit** (ink-bleu-nuit): all primary text and the empty checkbox ring.
- **Steel Secondary** (steel-secondary): secondary text, at least 4.5:1 on white and on the ground. **Steel Placeholder** (steel-placeholder) for placeholders. **Steel Control Border** (steel-control-border) for chevrons, empty plan stations and resting week stations, at least 3:1.
- **Hairline** (hairline): every separator. **Fill / Fill Strong** (fill, fill-strong): tonal backgrounds for chips, search, segmented tracks, ghost buttons, untravelled line track. **Faint** (faint): strike-through and the sheet grabber.
- **Status**: danger-fill for the delete « − » and danger-text for destructive labels, errors and overdue dates; warning-fill for the offline badge and warning-text for the priority diamond and pin; plaque-warning for the offline cloud on the plaque; switch-green only for a switch that is on.

### Named Rules
**The Touch Is Blue Rule.** Signage blue marks what can be tapped. A static label, a chart or a decoration is never signage blue.

**The Travelled Is Nuit Rule.** Done, travelled and current place are bleu nuit. Completion is never shown in green.

**The Own Line Rule.** A line colour belongs to its pillar alone. Green appears only for pillar 1 and for an on switch; magenta, orange and purple only for their pillars.

## Typography

**Display Font:** Fira Sans (with system-ui, -apple-system, sans-serif)
**Body Font:** Fira Sans (same stack)

**Character:** A humanist signage sans in Spiekermann's lineage, set in one family at three weights so titles, numerals, pastilles and body read as one sign system. Sizes are in rem so the phone's text-size setting scales them.

### Hierarchy
- **Display** (600, 4.5rem, line-height 0.92, -0.02em, lining tabular figures): the day numeral on the day plaque only. Drops to 3.75rem at 360px wide and 3rem in short landscape.
- **Headline** (600, 2.125rem, 1.206, -0.015em): the page title on its plaque. 1.875rem at 360px wide.
- **Title** (600, 1.375rem, 1.273, -0.01em): the session name in the session card; the chosen time in the time picker.
- **Title Section** (600, 1.25rem, 1.25, -0.01em): section headers above groups; the pillar score in the wheel legend.
- **Body** (400, 1.0625rem, 1.29): rows, inputs, buttons (buttons at 600).
- **Subhead** (400, 0.9375rem, 1.33): row subtitles, chips, toast text, summaries.
- **Footnote** (400, 0.8125rem, 1.38): group footers, segmented labels (500), helper text.
- **Label Caps** (600, 0.8125rem, 0.08em, uppercase): the weekday on the day plaque, and only there.
- **Caption** (0.75rem): plan station labels (S1, S8, S16), pastille numerals (600), number-field labels. **Tab Label** (500, 0.6875rem).

### Named Rules
**The Tabular Numeral Rule.** Every number that changes or lines up (the day numeral, counts, times, durations, scores, plan labels) uses tabular lining figures.

**The One Caps Line Rule.** Uppercase tracking is the weekday on the day plaque. Section headers and labels stay in sentence case.

## Layout

One column, centred, at most 560px wide, with a 16px gutter that grows to the safe-area inset. Spacing runs on a 4-point scale (with 2px and 6px optical half-steps). Groups are separated by 24px section gaps; rows are at least 48px high with 12px by 16px padding; every tap target is at least 44px. The top of each tab is its plaque; a 44px bar with the page title fades in on the ground colour once the plaque scrolls away. The dock floats 10px above the bottom safe area: a full-width pill of four tabs, with the 58px quick-add « + » sitting one dock height above it on the right. Sheets rise from the bottom to at most 92% of the visual viewport and follow the keyboard. At 360px or narrower, title sizes step down and the first tab takes a wider column; in landscape under 500px tall, the dock shrinks to 46px, tab labels hide and the day plaque lays the numeral beside the weekday and month.

## Elevation & Depth

Mostly flat: white groups sit on the steel ground by tone alone, and separators do the structural work. Shadows are reserved for the few things that sit above the page: the plaque (a short, navy-tinted lift so the enamel reads as a fixed sign), the floating dock, quick-add, context menu and anchored session bar, the sheet, and the slider knob.

### Shadow Vocabulary
- **Plaque** (`0 1px 2px rgba(11,37,69,.2), 0 10px 24px -8px rgba(11,37,69,.35)`): title plaque and day plaque.
- **Float** (`0 6px 20px rgba(14,27,44,.12), 0 0 0 1px rgba(14,27,44,.06)`): dock, quick-add, context menu, anchored action bar.
- **Sheet** (`0 -10px 40px rgba(0,0,0,.12)`): bottom sheets.
- **Knob** (`0 .5px 4px rgba(0,0,0,.12), 0 6px 13px rgba(0,0,0,.12), 0 0 0 .5px rgba(0,0,0,.04)`): slider thumbs.

### Named Rules
**The Solid Dock Rule.** Bars and docks are opaque white or opaque bleu nuit. No glass, no backdrop blur.

## Shapes

Gently rounded rectangles for surfaces (14px for groups, plaques, buttons and menus; 22px for sheet tops and the toast; 10px for search and the segmented track; 7px for its thumb and small number fields) and full circles for everything that is a station: checkboxes, pastilles, week stations, plan stations, the quick-add, the cloud button. Chips, the tab bar and the active tab are pills. The plaque carries a second, inner 1px white rule inset 5px whose radius is the outer radius minus 5px. Lines are 3px rounded strokes; separators are a single 1px hairline. The app icon is the same plaque: bleu nuit, an inner white rule, and a three-station line with the next station ringed.

### Named Rules
**The One Hairline Rule.** Every separator, divider and bar edge is 1px in the hairline colour (white at 16% on the plaque). No second weight, no double rules, except the plaque's inner rule.

## Components

### Buttons
- **Shape:** gently rounded (14px), full width, 50px high.
- **Primary:** signage blue with white 600 body text.
- **Done state:** turns bleu nuit once the action is recorded (« Séance faite »).
- **Ghost:** tonal fill with signage-blue text.
- **Press:** scales to 0.97 and dims to 85% over 100ms. Disabled is 40% opacity.
- **Text links and header actions:** signage blue, no underline, 44px high.

### Chips
- **Style:** pill, 36px high, tonal fill, ink text at subhead size.
- **State:** selected is signage blue with white text. The missed-session chip turns danger-text when on; the « fait » chip turns bleu nuit.

### Cards / Containers
- **Corner Style:** 14px.
- **Background:** white on the steel ground; sheets invert it (steel ground inside, white groups).
- **Shadow Strategy:** none at rest (see Elevation).
- **Border:** none; rows are split by the 1px hairline running full width.
- **Internal Padding:** 12px by 16px rows; 16px for the session card.

### Inputs / Fields
- **Style:** borderless text on white inside a group; search is a 10px-rounded tonal field with a 16px magnifier. Placeholders in steel placeholder.
- **Focus:** a 2px signage-blue ring, drawn on the containing group or field rather than the clipped input.
- **Error:** danger-text message below the field, and a 2px inset danger ring on short number fields.
- **Switch:** 51 by 31px track in fill-strong, switch-green when on, white knob.
- **Slider:** 4px track filled to the value in the pillar's line colour, 28px white knob.

### Navigation
- **Title plaque:** each tab opens on a bleu nuit plaque carrying the page title in headline type and the sync cloud button in a 12% white circle.
- **Dock:** opaque white pill of four tabs with 24px stroke icons and tab labels; the active tab is a bleu nuit pill with white icon and label. Tabs press to 0.94.
- **Quick-add:** 58px signage-blue circle with a white « + », always the primary capture; it steps aside when the time picker is open or when it would cover a page's primary button.
- **Sheets:** grabber, centred title, left and right text actions, drag to dismiss.
- **Long press on a row:** a white context menu with float shadow, scaling in from 0.96 over 160ms.

### The Line (signature)
The one reusable device: a 3px track with round stations, travelled part solid.
- **Day line** on the day plaque: one 14px station per planned item (up to 12; beyond, a plain progress track), white when done, the next one ringed in signage-blue-on-dark, with « n sur N » above it. The travelled stroke grows from the left over 420ms.
- **Week strip:** seven 30px stations joined by a fill-strong track; planned days are an ink ring, done days bleu nuit with a white check, today ringed in signage blue.
- **16-week plan:** sixteen 10px stations; S8 and S16 are larger correspondence stations with a double ring; the current week is a signage-blue ring; labels S1, S8, S16 underneath in caption figures.
- **Run bar:** an 8px pill split into segments proportional to duration, easy parts in fill-strong and work parts in bleu nuit.
- **List stations:** in a task or session group, each checkbox is a 24px station on a 3px vertical line running down the leading column, starting and stopping at the first and last row. A done checkbox fills bleu nuit with a white check.
- **Wheel of life:** one concentric ring per pillar, a 1px hairline guide under a butt-capped arc in the pillar's line colour, ending in a white end station stroked in that colour. Partly rated pillars draw at half opacity.

### Day Plaque
Aujourd'hui opens on a larger plaque: weekday in label caps, the day numeral in display type, month and year in plaque mist, then the day line. Notes about the day sit under a plaque-coloured hairline inside it.

### Ok Bar
After « Marquer comme faite » in the anchored session bar, the bar itself turns bleu nuit and says so in place (check icon, message, an undo link on a 16% white pill), then fades. Elsewhere the same confirmation uses the toast: a bleu nuit 22px-rounded bar above the dock, or at the top while a sheet is open.

### Pillar Pastille
A 22px circle in the pillar's line colour carrying its number (1 to 4) in white 600 caption figures, like a line number on a station sign.

## Do's and Don'ts

### Do:
- **Do** open every tab on a bleu nuit plaque with the 1px white rule inset 5px.
- **Do** draw progress as a line with stations, travelled part solid bleu nuit, next station ringed in signage blue.
- **Do** keep signage blue for what can be tapped and bleu nuit for what is done.
- **Do** confirm an action where it happened (the ok bar, the checkbox, the line) before reaching for a toast.
- **Do** use tabular lining figures for every changing number.
- **Do** keep every separator a single 1px hairline and every target at least 44px.
- **Do** honour reduced motion: transitions collapse to opacity and colour.

### Don't:
- **Don't** use a cream or warm-paper ground, or pure black text.
- **Don't** use glass, translucency or backdrop blur on the dock, bars or sheets.
- **Don't** use green for completion; green is pillar 1 and the on switch.
- **Don't** use a pillar's line colour outside that pillar.
- **Don't** reorder a line when a state changes; stations fill in place.
- **Don't** add a second family or a 700 weight; Fira Sans 400 / 500 / 600 covers every role.
