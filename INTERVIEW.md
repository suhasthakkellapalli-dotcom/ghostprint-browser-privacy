# Learning GhostPrint

## First walkthrough

1. Take a snapshot, resize the window, compare again and clear the baseline.
2. Open public/app.js and trace the handler. The first snapshot becomes the baseline. Every later scan compares nine values with that baseline and renders differences beside a shortened SHA-256 digest.
3. Follow the data. No database or login. Processing happens in the current browser tab. The baseline stays in memory until reload.
4. Read test.cjs and change a sample input. Predict the result before running it.

## One-minute pitch

I built GhostPrint to help users take a local snapshot, resize this window and compare. A matching digest cannot prove identity. JavaScript reads browser settings. Web Crypto hashes a fixed-order JSON snapshot. The first snapshot becomes the baseline. Every later scan compares nine values with that baseline and renders differences beside a shortened SHA-256 digest. Digests alone cannot explain changes. Comparing individual fields reveals exactly why the display changed. For a quick demo, here is what I would do. Take a snapshot, resize the window, compare again and clear the baseline. I used browser automation to check the main workflow and a narrow screen. The app cannot estimate global uniqueness or recognize a person. I would add per-signal controls beyond display dimensions.

## Interview practice

### 1. What problem does it solve?

Take a local snapshot, resize this window and compare. A matching digest cannot prove identity.

### 2. Who would use it?

Take a snapshot, resize the window, compare again and clear the baseline.

### 3. What technologies did you choose?

JavaScript reads browser settings. Web Crypto hashes a fixed-order JSON snapshot.

### 4. Where do you start reading?

Start with public/index.html and locate the control for the demo. Find its event handler in public/app.js.

### 5. How does data move?

The first snapshot becomes the baseline. Every later scan compares nine values with that baseline and renders differences beside a shortened SHA-256 digest.

### 6. What gets stored?

No database or login. Processing happens in the current browser tab. The baseline stays in memory until reload.

### 7. How does the UI communicate?

Python serves static files only. sample() uses Navigator, Screen, Intl and matchMedia after a click.

### 8. What was a tricky part?

Digests alone cannot explain changes. Comparing individual fields reveals exactly why the display changed.

### 9. Why keep key order fixed?

Changing serialization order changes the bytes passed to the digest.

### 10. Why might two users match?

Common defaults can produce identical inputs. The displayed digest is also truncated.

### 11. Does clearing cookies reset the comparison?

The app uses a variable in the page. Reloading or pressing Clear resets it.

### 12. How would you reproduce the demo?

Take a snapshot, resize the window, compare again and clear the baseline.

### 13. How do you test the interface?

Run node test.cjs. Playwright starts the app, drives Edge, checks for uncaught page errors and checks horizontal overflow at 390 pixels.

### 14. What is a limitation?

The app cannot estimate global uniqueness or recognize a person.

### 15. What would you build next?

I would add per-signal controls beyond display dimensions.


## Release walkthrough

Exclude display dimensions and pixel ratio before sampling. Changing the setting resets the baseline so both snapshots use the same fields. Try resizing with dimensions excluded.
