# Midway of Madness: Antique Field Guide

An unofficial static reference for the Dota 2 Midway of Madness event. It includes crafting routes, item descriptions and statistics, hero eligibility, a hero comparison matrix, and an achievement checklist. Updated 10 December 2026: 31 playable heroes, 31 craftable references, 38 crafting routes and 3 special references. The former 29-hero pool is explicitly historical (build 7010); 10 December recipes, effects, roster and achievement changes are community-datamined (7020–7022), not independently verified in-game. The collection target is 22; the 21 legacy items plus reported Apex candidate are a provisional estimate. Other new items can be tracked separately.

## Souvenir guide

`Souvenirs.html` (actual lowercase path: `souvenirs.html`) adds 124 documented hero-exclusive entries across 31 heroes and 59 historical shared entries, including a separate local boss-clear checklist. Full shared-pool eligibility and rarity values are linked to the dated source profiles, not asserted as current. Bex & Bogg and Dawnbreaker data are partial; 183 is documented coverage, not an official achievement total. Specific December 10 reported changes are annotated. No new hosting dependencies.

## Builds and run statistics

`builds.html` contains all 31 suggested hero routes, dated OpenDota-derived statistics, early new-hero cohorts, historical team results, a selectable Antique shopping budget, and a 64-node Strange Exchange calculator. Each recommendation is editorial; Antique targets are checked against historical direct pools, not guaranteed current availability. Stats are static snapshots, not a live feed. Planner choices are stored locally.

## Host with GitHub Pages

1. Create a new GitHub repository (for example, `midway-antique-guide`).
2. Extract the ZIP and upload its **contents** to the root of the repository's `main` branch. Ensure `index.html` is at the root, not inside another folder. Preserve the `assets` directory.
3. Open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, and click **Save**.
4. When the deployment completes, open the URL shown on the Pages settings screen, typically `https://YOUR-USERNAME.github.io/midway-antique-guide/`.

No Node.js, npm, database, API keys or build command are needed. GitHub Pages availability depends on the repository visibility and your account plan.

### Alternatively, push from a terminal

Run these commands from the extracted project directory, after creating an empty GitHub repository:

```bash
git init -b main
git add .
git commit -m "Publish Midway of Madness antique guide"
git remote add origin https://github.com/YOUR-USERNAME/midway-antique-guide.git
git push -u origin main
```

Then enable Pages as described above.

## Project layout

```text
.
├── index.html              # Guide, item catalogue, recipes and hero matrix
├── souvenirs.html          # Hero powers, search and boss-clear checklist
├── builds.html             # Hero builds, stats, upgrade and shopping planners
├── assets/
│   ├── css/styles.css       # Responsive dark theme and print styles
│   └── js/app.js            # Search, filters, checklist and image fallback
├── .nojekyll                # Serve static files without Jekyll processing
├── .gitignore
└── README.md
```

## Preview locally

You can open `index.html` in a browser, or serve the folder with Python:

```bash
python -m http.server 8000
```

Open `http://localhost:8000/`. The checklist saves progress in browser local storage. It is specific to the current browser and website origin; local progress does not automatically migrate to the hosted site.

## Image dependencies and attribution

The guide loads item and hero art from the Steam CDN and attempts to read embedded image data from the public [MCDAW/miluan-chart](https://github.com/MCDAW/miluan-chart) reference. The remote file is parsed as data, not executed as JavaScript. The site remains functional if those image sources are unavailable, but some images may be missing. An internet connection is needed for remote artwork. The asset URLs were preserved from the original guide; live remote image availability has not been verified in the packaging environment.

Community reference sources: [Midway Madness](https://midwaymadness.org/antiques), [Dota2Aid](https://dota2aid.com/midway-of-madness/antiques), [Dota Counter Pick](https://dotacounterpick.com/midway-of-madness), and the MCDAW data snapshot. Game names and artwork belong to their respective rights holders. This is an unofficial fan reference, not affiliated with or endorsed by Valve. No new licence for third-party assets or data is granted by this package.

## Updates

Edit `index.html` for item and hero content, `assets/css/styles.css` for appearance, and `assets/js/app.js` for interactive behaviour. Verify crafting recipes and roster changes against the live event before updating the snapshot. All local file links are relative so the site works at a GitHub Pages project subpath.
