# GhostPrint · What can a page see?

Take a local snapshot, resize this window and compare. A matching digest cannot prove identity.

## Try this feature

Exclude display dimensions and pixel ratio before sampling. Changing the setting resets the baseline so both snapshots use the same fields. Try resizing with dimensions excluded.

## Quick demonstration

Take a snapshot, resize the window, compare again and clear the baseline.

![Example session](preview.png)

## Run locally

Open PowerShell in this folder. Use Python 3.13 and Edge. No environment variables required.

```powershell
python -m http.server 4315 --bind 127.0.0.1 --directory public
```

Open http://127.0.0.1:4315 and stop the process with Ctrl+C. Keep this learning application local.

## Architecture and features

JavaScript reads browser settings. Web Crypto hashes a fixed-order JSON snapshot.

The first snapshot becomes the baseline. Every later scan compares nine values with that baseline and renders differences beside a shortened SHA-256 digest.

- public/index.html defines controls and labels.
- public/style.css handles responsive cards and narrow screens.
- public/app.js handles user events, results and failures.
- test.cjs drives the browser and regenerates preview.png from example data.

### Data model

No database or login. Processing happens in the current browser tab. The baseline stays in memory until reload.

### API

Python serves static files only. sample() uses Navigator, Screen, Intl and matchMedia after a click.

### Engineering decisions

Digests alone cannot explain changes. Comparing individual fields reveals exactly why the display changed.

## Tests

Install Node 24 and Microsoft Edge. Stop the app first. Use the same terminal and runtime environment as above.

```powershell
npm install --no-save --package-lock=false playwright-core@1.66.1
node test.cjs
```

## Limitations and next steps

The app cannot estimate global uniqueness or recognize a person. I would add per-signal controls beyond display dimensions.

See [interview guide](INTERVIEW.md).
