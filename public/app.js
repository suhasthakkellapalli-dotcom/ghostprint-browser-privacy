"use strict";
const $ = (id) => document.getElementById(id);
const show = (message) => ($("status").textContent = message);
function element(tag, text, cls = "") {
  const node = document.createElement(tag);
  node.textContent = text;
  node.className = cls;
  return node;
}
function bind(id, fn) {
  const node = $(id);
  node.addEventListener(
    node.tagName === "FORM" ? "submit" : "click",
    async (event) => {
      event.preventDefault();
      const button = event.submitter || node;
      button.disabled = true;
      show("Working…");
      try {
        await fn();
        if ($("status").textContent === "Working…") show("");
      } catch (error) {
        show(error.message);
      } finally {
        button.disabled = false;
      }
    },
  );
}

let baseline;
function sample() {
  return {
    Viewport: innerWidth + " × " + innerHeight,
    Screen: screen.width + " × " + screen.height,
    "Pixel ratio": String(devicePixelRatio),
    Languages: navigator.languages.join(", "),
    "Time zone": Intl.DateTimeFormat().resolvedOptions().timeZone,
    "Logical processors": String(
      navigator.hardwareConcurrency || "Unavailable",
    ),
    "Touch points": String(navigator.maxTouchPoints),
    Theme: matchMedia("(prefers-color-scheme:dark)").matches ? "Dark" : "Light",
    Motion: matchMedia("(prefers-reduced-motion:reduce)").matches
      ? "Reduced"
      : "Standard",
  };
}
bind("scan", async () => {
  const current = sample();
  if ($("exclude").checked) {
    delete current.Viewport;
    delete current.Screen;
    delete current["Pixel ratio"];
  }
  const hash = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode(JSON.stringify(current)),
  );
  const id = Array.from(new Uint8Array(hash), (v) =>
    v.toString(16).padStart(2, "0"),
  )
    .join("")
    .slice(0, 16);
  baseline ??= current;
  $("signals").replaceChildren();
  let count = 0;
  for (const [key, value] of Object.entries(current)) {
    const changed = value !== baseline[key];
    if (changed) count++;
    const row = element("div", key, "item row");
    row.append(element("b", changed ? baseline[key] + " → " + value : value));
    $("signals").append(row);
  }
  $("summary").replaceChildren();
  for (const [label, value] of [
    ["Snapshot digest · first 16 hex", id],
    ["Changes from baseline", count + " changed"],
  ]) {
    const card = element("article", label);
    card.append(element("strong", value));
    $("summary").append(card);
  }
  $("scan").textContent = "Compare again";
});
$("exclude").onchange = () => $("reset").click();
bind("reset", () => {
  baseline = null;
  $("summary").replaceChildren();
  $("signals").textContent = "Nothing sampled yet.";
  $("scan").textContent = "Take snapshot";
});
