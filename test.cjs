const { chromium } = require("playwright-core");
const assert = require("node:assert/strict");
const { spawn } = require("node:child_process");
(async () => {
  const child = spawn(
    ...[
      "python",
      [
        "-m",
        "http.server",
        "4315",
        "--bind",
        "127.0.0.1",
        "--directory",
        "public",
      ],
    ],
    { stdio: "inherit", env: { ...process.env, ...{} } },
  );
  let browser;
  try {
    browser = await chromium.launch({ channel: "msedge" });
    const p = await browser.newPage();
    p.setDefaultTimeout(12000);
    const errors = [];
    p.on("pageerror", (err) => errors.push(err.message));
    const url = "http://127.0.0.1:4315";
    for (let i = 0; i < 60; i++) {
      if (child.exitCode !== null) throw Error("Server stopped");
      try {
        await p.goto(url);
        break;
      } catch {
        await new Promise((r) => setTimeout(r, 200));
      }
    }
    const click = (id) => p.click("#" + id),
      fill = (id, v) => p.fill("#" + id, v),
      see = (t) => p.getByText(t, { exact: false }).first().waitFor();
    await p.emulateMedia({
      colorScheme: "light",
      reducedMotion: "no-preference",
    });
    await click("scan");
    await see("0 changed");
    const before = await p.innerText("#summary");
    await click("scan");
    assert.equal(before, await p.innerText("#summary"));
    await p.setViewportSize({ width: 900, height: 720 });
    await click("scan");
    await p.waitForFunction(() =>
      document.querySelector("#signals").innerText.includes("900 × 720"),
    );
    assert.match(await p.innerText("#summary"), /[12] changed/);
    await p.screenshot({ path: "preview.png", fullPage: true });
    await p.check("#exclude");
    await see("Nothing sampled");
    await click("scan");
    await see("0 changed");
    assert.equal(await p.locator("#signals .item").count(), 6);
    await click("reset");
    await see("Nothing sampled");
    await click("scan");
    await see("0 changed");
    await p.setViewportSize({ width: 390, height: 844 });
    assert(
      await p.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    );
    assert.equal(child.exitCode, null);
    assert.deepEqual(errors, []);
    console.log("PASS GhostPrint");
  } finally {
    child.kill();
    await browser?.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
