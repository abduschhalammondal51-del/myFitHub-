# myFitHub — Fitness, Habits & Activity Hub

`myFitHub` is a browser-based student health and fitness web application created for the Ignite AI Buildathon (IAIB) 2026 under the **BUILD - Health and Fitness** track. It helps students and everyday users turn long study or screen hours into steady daily movement, track active minutes and post-session energy ratings, work toward a weekly active-minutes target, manage daily habits and reminders, and view dynamic smart alerts—all without login walls or a backend server.

## Problem & Motivation
Long study sessions, sitting, and screen time often make physical activity irregular. Users may want to walk, run, cycle, do calisthenics, or stretch, yet lose track of their weekly active minutes, forget when they last exercised, or miss how their energy responds to different activities.

`myFitHub` brings logging, progress tracking, guidance, scheduling, reminders, quick notes, and daily habits into one calm, responsive workspace that runs directly in a web browser and stores user data locally in `localStorage`.

## Features Included

### Mandatory Workflow Features (F1–F6)
- **F1 — Add an Entry:** Log `Date`, `Activity` (`Walking`, `Running`, `Cycling`, `Sports`, `Calisthenics`, `Mobility`), `Minutes`, and `Energy After (1–5)`. Input validation checks for valid dates, blocks future dates, and enforces whole minutes from `1` to `1440` and energy scores from `1` to `5`.
- **F2 — Saved History:** Lists saved sessions with newest entries first and persists entries across page reloads using browser `localStorage`.
- **F3 — Edit and Delete:** Edit any existing record or delete a record, automatically recalculating weekly totals, streak counts, personal bests, charts, and smart alerts.
- **F4 — Filter or Search:** Search by activity name or date, filter by activity category, and filter by date range (`All Time`, `This Week` covering today plus the previous 6 days, or `Custom Date Range`).
- **F5 — Goal and Dashboard:** Set or boost a weekly active-minutes goal and inspect active minutes in the last 7 days, active days in the last 7 days, average post-session energy, a goal progress bar, an activity-type bar chart, a 7-day movement trend line chart, and a focus breakdown ring chart.
- **F6 — Smart Alerts:** Generates dynamic, date-aware status alerts—including multi-day inactivity notices, recent activity status, and remaining minutes toward the weekly goal.

### Interface, Shortcuts & Supporting Tools
- **Dual-Tone Hero & Floating Widget Card:** Features the `myFitHub` mark, live date and time clock, split two-tone hero styling, three background themes (`Light`, `Dark`, and `Calm`) paired with soft neutral cards and selected dark accent cards, and a gently floating focus widget with custom user greeting (`Hi <Name>`), 7-day goal & streak summary, `Personal Best`, `Habit Challenge` counter, `+15m Goal Boost`, and `Start Timer` shortcut.
- **Synchronized Four-Tab Navigation & `Move your way` Strip:** Includes a `Move your way` quick-activity strip (`Walking`, `Running`, `Cycling`, `Calisthenics`) and four synchronized tabs (`Overview`, `Log & Timer`, `Plans & Habits`, `History`) at both the top and the bottom quick bar.
- **Overview Guidance, Calendar & Analytics:** Pairs side-by-side **What To Do Now** guidance with an interactive monthly **Calendar** (highlighting today, selected dates, and logged days) and pairs **Last 7 Days Movement Trend** with **Focus Breakdown**.
- **Plans, Training Programs, Schedule, Reminders, Quick Notes & Habits:** Features 6 activity-illustrated **Training Programs** cards that prefill the log form, a `Sun`–`Sat` **Weekly Class Schedule**, local **Reminders**, **Quick Notes** saved to `localStorage`, and a daily **Daily Habits** checklist.
- **Workout Timer & Data Utilities:** Includes a live workout timer (`Start`, `Pause`, `Reset`, `Send Minutes`), a consecutive active-day streak badge, sample data loader, and reset control.

## Tech Stack & AI Assistance
- **Technologies:** HTML5, CSS3 (CSS custom properties, responsive grid layouts, subtle motion), and Vanilla JavaScript (`localStorage` persistence and HTML5 `<canvas>` charts).
- **AI Assistance & Student Role:** Developed with AI assistance for structuring layout, styling, and JavaScript logic, while problem framing, visual direction, testing, and review were carried out by the student creator.

## Project Files
- `index.html` — Page structure, tabs, hero widget, calendar, canvases, forms, and sections.
- `style.css` — Themes, dual-tone hero, dark accent cards, responsive rules, and animations.
- `app.js` — Validation, CRUD state, `localStorage` persistence, calendar, charts, timer, and alerts.
- `README.md` — Project overview, features, local setup guide, and disclaimer.

## How to Run Locally
1. Keep `index.html`, `style.css`, `app.js`, and `README.md` inside the same project folder.
2. Open `index.html` through a code editor live preview or local server (such as Acode, Spck Editor, or VS Code Live Server) so CSS and JavaScript files load reliably and `localStorage` works properly.
3. No account or external backend is required; all entries, goals, names, notes, habits, and reminders stay in your browser's `localStorage`.

## Disclaimer
This project is a student demo application built for educational purposes using sample or user-entered data. It does not provide medical, health, or fitness advice, and no personal data is transmitted to external servers.
> **Note:** `myFitHub` is an independent student hackathon project and is not affiliated with, endorsed by,  or  connected to  any existing commercial fitness platforms or services bearing a similar name.
