import assert from "node:assert/strict";
import {existsSync} from "node:fs";
import {chromium} from "playwright";
import {servePublic} from "./browser-test-site.mjs";

// Lesson animations stay still until the picture is tapped, then loop until it
// is tapped again. The picture is the only control, and page zoom on a phone is
// never switched off.
const {server, base} = await servePublic();
const browser = await chromium.launch(existsSync(chromium.executablePath()) ? {} : {executablePath: "/usr/bin/chromium"});
const pages = [
  ["GCSE Diffusion Learn", "/gcse/?tier=foundation#subtopic-b1-diffusion?route=learn", ["diffusion-gas", "diffusion-oxygen-cell"]],
  ["GCSE Osmosis part 2 Learn", "/gcse/?tier=foundation#subtopic-b1-osmosis2?route=learn", ["osmosis-red-blood-cells"]],
  ["GCSE Metallic bonding Learn", "/gcse/?tier=foundation#subtopic-c2-metallic?route=learn", ["current-metal-wire"]],
  ["KS3 Forces (own clip)", "/ks3/lesson/?topic=forces&guided=1", ["own-slinky-drop"]],
  ["KS3 Reproduction (own clip)", "/ks3/lesson/?topic=reproduction&guided=1", ["own-bumblebee-on-blossom"]],
  ["KS3 Light and sound (own clip)", "/ks3/lesson/?topic=light-and-sound&guided=1", ["own-marmore-falls-rainbow-valley", "own-crowd-shadows-stage-lights", "own-fish-tank-surface-reflection"]],
  ["GCSE Chemistry recycling (own clip)", "/science-catch-up/lesson/?generic=1&topic=c10-recycle", ["own-paper-recycling-bin"]],
  ["GCSE Physics stopping distance (own clip)", "/science-catch-up/lesson/?generic=1&topic=p5-stopping", ["own-snowy-road-at-dusk"]],
  ["GCSE Physics acceleration (own clip)", "/science-catch-up/lesson/?generic=1&topic=p5-accel", ["own-car-slowing-with-speed-shown"]],
  ["GCSE Energy transfers falling and rising (own clips)", "/science-catch-up/lesson/?generic=1&topic=p1-kegpe", ["own-zip-wire-ride", "own-rope-lift-and-swing-by-net"]],
  ["GCSE Uses of electromagnetic waves (own clip)", "/science-catch-up/lesson/?generic=1&topic=p6-uses", ["own-uv-torch-fluorescence-in-tub"]],
  ["KS3 Electricity", "/ks3/lesson/?topic=electricity&guided=1", ["circuit-single"]],
  ["Year 9 Osmosis", "/science-catch-up/lesson/?topic=osmosis&year=9", ["osmosis-utube"]],
  // A-level and Human Biology: each animation is stacked directly above the still
  // figure (the fourth item is a heading or caption that must come after the last
  // animation). The still figures stay until the teacher decides they can go.
  ["A-level Simple and facilitated diffusion", "/alevel/#catchup-a2-diffusion", ["membrane-simple-diffusion", "membrane-channel-protein", "membrane-glucose-carrier"], "Two routes down a concentration gradient"],
  ["A-level Osmosis and water potential", "/alevel/#catchup-a2-osmosis", ["osmosis-utube-ks5"], "Net water movement across a membrane"],
  ["A-level Osmosis Learn step: cells", "/alevel/#theory-a2-osmosis?route=learn&task=learn-cells", ["osmosis-red-blood-cells-ks5", "osmosis-plant-cells-ks5"]],
  ["A-level Osmosis answers", "/alevel/#catchup-a2-osmchain", ["osmosis-plant-cells-ks5"], "Follow the osmosis chain"],
  ["A-level Active transport and co-transport", "/alevel/#catchup-a2-active", ["membrane-cotransport-ileum"], "Glucose absorption in the ileum"],
  ["A-level How the carrier works", "/alevel/#catchup-a2-active", ["membrane-active-transport"], "Against the concentration gradient, using a carrier protein and ATP", ["Start step by step", "Next step", "Next step"]],
  ["A-level Neurones and the resting potential", "/alevel/#catchup-a6-resting", ["axon-resting-potential", "membrane-sodium-potassium-pump"], "Maintaining the resting potential"],
  ["A-level Action potentials", "/alevel/#catchup-a6-actionpot", ["axon-voltage-gated-channels", "axon-action-potential-propagation"], "An action potential over time"],
  ["A-level Speed of conduction", "/alevel/#catchup-a6-speed", ["axon-conduction-side-by-side", "axon-myelin-insulation"], "Conduction along a myelinated axon"],
  ["A-level Refractory period", "/alevel/#catchup-a6-speed", ["axon-refractory-period"], "The refractory region and impulse direction"],
  ["A-level Synaptic transmission", "/alevel/#catchup-a6-synapse", ["synapse-calcium-channels"], "Calcium triggers transmitter release"],
  ["A-level Absorption in the ileum", "/alevel/#catchup-a3-absorption", ["membrane-cotransport-ileum", "micelle-lipid-absorption"], "Sodium–glucose co-transport"],
  ["A-level Absorption into a lacteal", "/alevel/#catchup-a3-absorption", ["lipid-absorption-lacteal"], "Lipid absorption into a lacteal"],
  ["A-level Digestion", "/alevel/#catchup-a3-digestion", ["lipid-digestion-micelle-formation"], "Lipid and protein digestion"],
  ["A-level Triglycerides and phospholipids", "/alevel/#catchup-a1-lipids", ["lipid-structures-in-water"], "Phospholipids in water"],
  ["Human Biology Cell membranes and transport", "/human-biology/#catchup/f170/1.1.4", ["membrane-channel-protein", "osmosis-utube-ks5", "membrane-active-transport"], "Compare the two movements"],
  ["Human Biology carrier protein diffusion", "/human-biology/#catchup/f170/1.1.4", ["membrane-glucose-carrier"], "Follow binding, shape change and release"],
  ["Year 9 Ionic compounds", "/science-catch-up/lesson/?topic=ionic-conduction&year=9", ["ionic-solid", "ionic-molten"]],
  ["Year 9 Melting molecular substances", "/science-catch-up/lesson/?topic=molecular-melting&year=9", ["ice-melting"]],
  ["Year 9 Enzymes", "/science-catch-up/lesson/?topic=enzymes&year=9", ["enzyme-lock-and-key"]],
  ["A-level Enzymes catch-up", "/alevel/#catchup-a1-enzymes", ["enzyme-binding"]],
  ["A-level Tropisms catch-up (own clip)", "/alevel/#catchup-a6-tropisms", ["own-seedlings-turning-timelapse"]],
  ["A-level Species catch-up (own clip)", "/alevel/#catchup-a4-species", ["own-fallow-deer-rut-new-forest"]],
  ["A-level Homeostasis catch-up (own clip)", "/alevel/#catchup-a6-homeo", ["own-thermal-imaging-camera"]],
  ["A-level Insect gas exchange catch-up (own clip)", "/alevel/#catchup-a3-insects", ["own-locust-on-glass-underside"]]
];
const state = animation => animation.locator("video").first().evaluate(video => ({
  paused: video.paused, loop: video.loop, muted: video.muted, src: video.getAttribute("src"), time: video.currentTime
}));

try {
  for (const [width, mobile] of [[1280, false], [390, true], [320, true]]) {
    const context = await browser.newContext({viewport: {width, height: 844}, isMobile: mobile, hasTouch: mobile});
    const page = await context.newPage();
    const videoRequests = [];
    // On the phone, use a real touch tap.
    const press = locator => mobile ? locator.tap() : locator.click();
    page.on("request", request => { if (/\.mp4(\?|$)/.test(request.url())) videoRequests.push(request.url()); });
    await page.goto(base + pages[0][1]);
    const canPlayMp4 = await page.evaluate(() => document.createElement("video").canPlayType('video/mp4; codecs="avc1.42E01E"') !== "");
    for (const [label, path, names, stillAfter, open = []] of pages) {
      videoRequests.length = 0;
      await page.goto(base + path);
      // An animation inside a step-by-step lesson appears once its step is open.
      for (const name of open) await press(page.getByRole("button", {name, exact: true}));
      const first = page.locator(`lesson-animation[resource="${names[0]}"]`);
      await first.waitFor({state: "attached"});
      await first.scrollIntoViewIfNeeded();
      assert.equal(await page.locator("lesson-animation").count() >= names.length, true, label);
      for (const name of names) assert.ok(await page.locator(`lesson-animation[resource="${name}"]`).count() >= 1, `${label}: ${name} is on the page`);
      if (stillAfter) {
        // The still figure stays, and some copy of it comes after the last animation.
        const stillFollows = await page.evaluate(([last, text]) => {
          const anims = [...document.querySelectorAll(`lesson-animation[resource="${last}"]`)];
          const animation = anims[anims.length - 1];
          return [...document.querySelectorAll("figure")].some(figure => !animation.contains(figure) && figure.textContent.includes(text)
            && (animation.compareDocumentPosition(figure) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0);
        }, [names[names.length - 1], stillAfter]);
        assert.equal(stillFollows, true, `${label}: the still figure "${stillAfter}" stays below the animation`);
      }
      const picture = first.locator("button.lesson-animation-picture");

      // The picture is the only control: no separate Play, Pause or Enlarge buttons.
      assert.equal(await first.locator("button").count(), 1, `${label}: one button only`);
      assert.equal(await first.getByRole("button", {name: /Enlarge/}).count(), 0, `${label}: no Enlarge button`);

      // Still until tapped: poster only, no video file requested, not playing.
      await page.waitForTimeout(1200);
      assert.deepEqual(videoRequests, [], `${label}: no video file before Play`);
      const before = await state(first);
      assert.equal(before.paused, true, `${label}: starts still`);
      assert.equal(before.src, null, `${label}: video not loaded yet`);
      assert.equal(before.loop, true, `${label}: loops`);
      assert.equal(before.muted, true, `${label}: silent`);
      assert.match(await first.locator("video").getAttribute("poster"), /-poster\.(png|webp)$/);
      assert((await first.locator("figcaption").textContent()).length > 40, `${label}: has a caption`);
      assert.match(await picture.getAttribute("aria-label"), /^Play animation: /, `${label}: named for screen readers`);
      assert.equal((await first.locator("#" + await picture.getAttribute("aria-describedby")).textContent()).length > 60, true, `${label}: text equivalent`);

      // Tap the animation to play.
      await press(picture);
      if (!canPlayMp4) {
        // Chromium builds without H.264 (such as the Playwright download) cannot
        // play the file. The still image and caption must stay and the control goes.
        await first.locator("figure.is-still").waitFor({timeout: 15000});
        assert(videoRequests.length >= 1, `${label}: video requested after Play`);
        assert.equal(await picture.isDisabled(), true, `${label}: control disabled when the video cannot play`);
        assert((await first.locator("figcaption").textContent()).length > 40);
        continue;
      }
      await page.waitForFunction(el => { const v = el.querySelector("video"); return !v.paused && v.currentTime > 0.3; }, await first.elementHandle(), {timeout: 15000});
      assert(videoRequests.length >= 1, `${label}: video requested after Play`);
      assert.match(await picture.getAttribute("aria-label"), /^Pause animation: /);

      // Tap the animation again to pause.
      await press(picture);
      assert.equal((await state(first)).paused, true, `${label}: tapping the animation pauses it`);
      assert.match(await picture.getAttribute("aria-label"), /^Play animation: /);

      // The keyboard can do the same.
      await picture.focus();
      const timeBeforeEnter = (await state(first)).time;
      await page.keyboard.press("Enter");
      // Wait until the picture is really moving again. "Not paused" is true the instant
      // play is asked for, and a Space pressed a few milliseconds later is not acted on.
      await page.waitForFunction(([el, t]) => { const v = el.querySelector("video"); return !v.paused && v.currentTime > t + 0.05; }, [await first.elementHandle(), timeBeforeEnter], {timeout: 15000});
      await page.keyboard.press("Space");
      assert.equal((await state(first)).paused, true, `${label}: keyboard pauses`);

      // Tapping resumes from where it stopped (it loops, so time stays in range).
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 2), true, `${label}: no sideways page scroll`);
    }
    await context.close();
  }

  // If the video cannot be fetched, the still image and caption stay and the control is disabled.
  {
    const page = await browser.newPage({viewport: {width: 390, height: 844}});
    await page.route("**/*.mp4", route => route.abort());
    await page.goto(base + pages[0][1]);
    const first = page.locator("lesson-animation").first();
    await first.locator("button.lesson-animation-picture").click();
    await first.locator("figure.is-still").waitFor({timeout: 15000});
    assert.equal(await first.locator("button.lesson-animation-picture").isDisabled(), true, "control disabled after a failed load");
    assert(await first.locator("video").evaluate(video => video.poster.endsWith("-poster.png")));
    assert((await first.locator("figcaption").textContent()).length > 40);
    await page.close();
  }

  // Phones may always pinch-zoom.
  for (const [, path] of pages) {
    const page = await browser.newPage();
    await page.goto(base + path);
    const viewport = await page.locator('meta[name="viewport"]').getAttribute("content");
    assert.doesNotMatch(viewport, /user-scalable\s*=\s*(no|0)|maximum-scale/i, path);
    await page.close();
  }
  console.log("Lesson animation checks passed.");
} finally {
  await browser.close();
  server.close();
}
