const { chromium } = require("playwright"),
  assert = require("node:assert/strict");
(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  try {
    for (const width of [390, 1440]) {
      const p = await browser.newPage({ viewport: { width, height: 920 } });
      p.setDefaultTimeout(4500);
      const errors = [];
      p.on("pageerror", (e) => errors.push(e.message));
      let calls = 0,
        starts = 0;
      await p.route("**/api/growth-plan", (route) => {
        const body = route.request().postDataJSON();
        if (body.stage === "start") {
          assert.deepEqual(body, {
            stage: "start",
            contact: "Jordan Lee",
            email: "owner@example.org",
            website: "example.org",
            company: "",
          });
          starts++;
          return route.fulfill({
            status: starts === 1 ? 503 : 200,
            json: { ok: starts > 1 },
          });
        }
        assert.equal(body.offer, "Kitchen renovations");
        assert.equal(body.website, "example.org");
        assert.equal(body.market, "Austin, TX");
        assert.equal(body.goal, "6 new clients");
        return route.fulfill({
          status: ++calls === 1 ? 503 : 200,
          json: { ok: calls > 1 },
        });
      });
      await p.goto(process.env.URL || "http://localhost:3877/growth-plan");
      assert.equal(await p.locator("#thanks a[target='_blank']").count(), 0);
      const click = (s) => p.locator(s).first().click(),
        fill = (k, v) => p.fill('[name="' + k + '"]', v),
        next = () => click("dialog [type=submit]");
      assert.doesNotMatch(
        await p.locator("body").innerText(),
        /choose your hour and pay|choose your consultation time after|simulated/i,
      );
      await click("[data-start]");
      await fill("contact", "Jordan Lee");
      await fill("website", "example.org");
      await fill("email", "owner@example.org");
      await next();
      await p.locator("#error:not(:empty)").waitFor();
      assert.equal(await p.inputValue("[name=email]"), "owner@example.org");
      await next();
      await p.locator("[name=offer]").waitFor();
      assert.equal(starts, 2);
      assert.equal(calls, 0);
      await p.reload();
      await click("[data-start]");
      await fill("offer", "Kitchen renovations");
      await fill("market", "Austin, TX");
      await fill("goal", "6 new clients");
      await next();
      await p.reload();
      await click("[data-start]");
      await next();
      await p.locator("#error:not(:empty)").waitFor();
      await next();
      await p.waitForURL("**/growth-plan/thank-you");
      assert.match(
        await p.locator("#thanks").innerText(),
        process.env.GROWTH_PLAN_BOOKING_URL ? /Pay \$497 through Stripe to confirm/ : /Email Avi for the booking link/,
      );
      const booking = p.locator("#thanks a[target='_blank']");
      if (process.env.GROWTH_PLAN_BOOKING_URL) {
        assert(await booking.isVisible());
        assert.equal(await booking.getAttribute("href"), process.env.GROWTH_PLAN_BOOKING_URL);
        assert.equal(await booking.getAttribute("rel"), "noopener noreferrer");
      } else {
        assert.equal(await booking.count(), 0);
      }
      assert.equal(calls, 2);
      assert.equal(await p.locator("[data-pay],[data-slot]").count(), 0);
      assert(await p.evaluate(() => document.body.scrollWidth <= innerWidth));
      assert.deepEqual(errors, []);
      console.log("PASS", width, "onboarding, reload, retry, booking handoff");
      await p.close();
    }
  } finally {
    await browser.close();
  }
})().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
