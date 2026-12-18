# Habitus

A minimal, local-first habit tracker for building sustainable daily routines. Habitus is an early-stage, independent open-source project, not an established library. No adoption, download, or community contribution statistics are claimed.

## Features (v0.1.0)

- Create, edit, and end daily habits with categories and optional goal notes.
- Check off habits today or on prior dates.
- View daily completion, consecutive fully completed days, seven-day trends, and weekly category completion.
- Save records in browser localStorage without accounts or a remote database.
- Export and import a versioned JSON backup. Import replaces existing records after confirmation.
- Responsive Korean-language interface.

## Getting started

No npm installation, build step, or external service is needed. Serve the `dist` directory with any static HTTP server:

```sh
python3 -m http.server 8000
```

Open http://localhost:8000 in your browser. For GitHub Pages, publish the root of the main branch. The UI uses relative asset paths.

Run the core tests with Node.js 18+:

```sh
node --test core.test.js
```

## Data and privacy

Data is stored per browser profile and origin. It is not synced across devices. Private browsing, clearing site data, browser quotas, or changing origins may remove or make records inaccessible. Export backups regularly. Backups contain your habit names, notes, and daily status; keep them private.

Daily habits count from their creation date through the day before they are ended. Ending a habit preserves prior days' records but excludes it from the current day's totals. Editing a habit changes its label/category for all historical displays. The seven-day completion rate is completed habit-days divided by scheduled habit-days (not an unweighted daily average). A streak counts consecutive fully completed days through today, or yesterday if today is not yet complete. Days with no scheduled habits break a streak.

## Project structure

- `index.html`: app shell
- `styles.css`: responsive design
- `core.js`: date, habit, analytics, and backup logic
- `app.js`: UI and browser storage
- `core.test.js`: automated core tests
- `ROADMAP.md`: proposed future work
- `CONTRIBUTING.md`: contributing guidelines

## Contributing

Bug reports, accessibility improvements, localization, and tests are welcome. Please use synthetic data in issues and pull requests. See [CONTRIBUTING.md](CONTRIBUTING.md).

## License

MIT. See [LICENSE](LICENSE).

## Status

Initial MVP. Planned capabilities (cloud synchronization, accounts, AI-assisted planning, and premium services) are not implemented. The core can remain open under MIT while optional hosted services may be explored separately. This is a proposal, not a commitment to pricing or release dates.
