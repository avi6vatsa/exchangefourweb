/* Scroll through a simulated sale or choose a test ride. No customer data is sent. */
(() => {
  const $ = (s) => document.querySelector(s),
    all = (s) => [...document.querySelectorAll(s)];
  const svg = (name) =>
    '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-' + name + '"/></svg>';
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  $("#openMenu").onclick = () => $("#menu").showModal();
  $("#menu").onclick = (e) => {
    if (e.target.closest("button,a") || e.target === $("#menu")) $("#menu").close();
  };

  let step = 0,
    hilly = false,
    booking = false,
    saturday = false;
  function chapter() {
    const bike = hilly ? "Ridge" : "City";
    return [
      [
        "01 / The first message",
        "Find out what matters.",
        "A shopper messages your shop after seeing two bikes on Instagram. Your agent asks about the ride before talking price.",
        "A few miles on flat streets and a steep climb home call for different advice.",
      ],
      [
        "02 / The recommendation",
        hilly ? "That hill changes the answer." : "Give them a reason to choose.",
        hilly
          ? "On a steep climb, lower gears make pedaling easier. Now the Ridge earns its higher price."
          : "Your agent compares the bikes against the shopper’s commute. On flat streets, the City saves them $290.",
        "Try a different route. The recommendation changes with it.",
      ],
      [
        "03 / The follow-up",
        "Follow up on their time.",
        "The shopper asks for a message after work. Your agent follows up that evening about the " +
          bike +
          " they talked about.",
        "A link makes it easy to buy now. A test ride gives a hesitant shopper a reason to visit.",
      ],
      booking
        ? [
            "04 / The booking",
            "Book the test ride.",
            "Your agent checks the shop calendar, offers two open times and books the one the shopper chooses in chat.",
            "Your team knows which bike to have ready and when to expect them.",
          ]
        : [
            "04 / The sale",
            "Make the last step easy.",
            "One link takes the shopper straight to the " +
              bike +
              ". They check out on your site without having to search again.",
            "If they’d like to try it first, your agent can book a test ride in the same conversation.",
          ],
    ][step];
  }
  function scenario() {
    const bike = hilly ? "Ridge" : "City",
      price = hilly ? "$980" : "$690";
    const model = (name) =>
      '<svg class="velo" viewBox="0 0 192 114" aria-hidden="true"><use href="#' +
      name.toLowerCase() +
      'model"/></svg>';
    const pair =
      '<div class="bikes"><div>' +
      model("City") +
      "City <b>$690</b></div><div>" +
      model("Ridge") +
      "Ridge <b>$980</b></div></div>";
    const shopper = (phrase) =>
      '<div class="say buyer"><span class="sr">Shopper. </span>' + phrase + "</div>";
    const agent = (phrase) =>
      '<div class="say agent"><span class="sr">AI sales agent. </span>' + phrase + "</div>";
    const button = (id, label, attr = "") =>
      '<button type="button" id="' + id + '" ' + attr + ">" + label + "</button>";
    const choices = (buttons) => '<div class="picks">' + buttons + "</div>";
    const product =
      '<div class="bikelink">' +
      model(bike) +
      "<div><b>" +
      bike +
      " · " +
      price +
      "</b><div>" +
      (step === 3 ? "Shop link sent" : hilly ? "Lower gears for hills" : "For flat city streets") +
      "</div></div></div>";
    const stamp = (title, info) =>
      '<div class="stamp"><span><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-check"/></svg></span><div><b>' +
      title +
      "</b><div>" +
      info +
      "</div></div></div>";
    const alt = button(
      "otherPath",
      '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-refresh"/></svg> ' +
        (booking ? "See the purchase" : "See the test ride"),
    );
    let inside;
    if (step === 0)
      inside =
        pair +
        shopper("Is the Ridge worth the extra $290?") +
        agent("What’s your usual ride like? How far, and any hills?");
    if (step === 1)
      inside =
        shopper(
          hilly
            ? "Six miles, with a steep hill on the way home."
            : "Three flat miles each way to work.",
        ) +
        agent(
          hilly
            ? "I’d pick the Ridge. Its lower gears will make that climb home easier."
            : "I’d go with the City. You’ll save $290 and won’t miss the extra climbing gears.",
        ) +
        product +
        button(
          "switchRide",
          '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-refresh"/></svg> ' +
            (hilly ? "Try a flat commute" : "What if there’s a hill?"),
        );
    if (step === 2)
      inside =
        shopper("I’m at work. Can you send me that after five?") +
        '<div class="later">Today at 5:15 PM</div>' +
        agent("Still thinking about the " + bike + "? I can send a link or set up a test ride.") +
        choices(button("chooseBuy", "Send the link") + button("chooseRide", "Can I try it first?"));
    if (step === 3 && !booking)
      inside =
        shopper("Send the link, please.") +
        agent("Here’s the " + bike + " we picked out.") +
        product +
        '<div class="receipt">' +
        stamp("Order confirmed · " + price, "Westside Bikes online store") +
        "</div>" +
        alt;
    if (step === 3 && booking)
      inside =
        shopper("Can I try it first?") +
        agent("Of course. Which time works for a test ride on the " + bike + "?") +
        choices(
          button("chooseThu", "Thu, 5 PM", 'aria-pressed="' + !saturday + '"') +
            button("chooseSat", "Sat, 10 AM", 'aria-pressed="' + saturday + '"'),
        ) +
        stamp("Test ride booked · " + bike, saturday ? "Saturday at 10 AM" : "Thursday at 5 PM") +
        alt;
    return (
      '<div class="thread shell"><div class="sheethead"><span><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-spark"/></svg></span><b>Westside Bikes</b><small>AI sales agent</small><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-insta"/></svg></div><div class="conversation">' +
      inside +
      "</div></div>"
    );
  }
  function renderStage() {
    const c = chapter();
    $("#stage").innerHTML =
      `<div class="explain"><small>${c[0]}</small><h3>${c[1]}</h3><p>${c[2]}</p><p>${c[3]}</p></div><div class="illustration">${scenario()}</div>`;
    all("[data-step]").forEach((e, i) => e.setAttribute("aria-pressed", String(i === step)));
    $("#prevStep").disabled = step === 0;
    $("#nextStep").innerHTML =
      step === 3
        ? 'Replay <svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-refresh"/></svg>'
        : 'Next step <svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-right"/></svg>';
  }
  function showStep(n, align = true) {
    if (scene && align) {
      const c = scene.campaign;
      seek(c, scene.pre + (c.travel - scene.pre) * [0.09, 0.335, 0.555, 0.88][n]);
      return;
    }
    step = n;
    renderStage();
    if (align)
      $("#example").scrollIntoView({
        block: "start",
        behavior: reduced.matches ? "instant" : "smooth",
      });
  }
  all("[data-jump]").forEach(
    (el, i) =>
      (el.onclick = () => {
        showStep(i);
        all("[data-step]")[i].focus({ preventScroll: true });
      }),
  );
  all("[data-step]").forEach((el, i) => {
    el.onclick = () => showStep(i);
    el.onkeydown = (e) =>
      arrows(e, i, 4, (n) => {
        showStep(n);
        all("[data-step]")[n].focus({ preventScroll: true });
      });
  });
  $("#nextStep").onclick = () => {
    if (step === 3) {
      hilly = false;
      booking = false;
      saturday = false;
    }
    showStep((step + 1) % 4);
  };
  $("#prevStep").onclick = () => showStep(Math.max(step - 1, 0));

  $("#stage").onclick = (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    switch (b.id) {
      case "switchRide":
        hilly = !hilly;
        break;
      case "chooseBuy":
      case "chooseRide":
        booking = b.id === "chooseRide";
        showStep(3);
        break;
      case "chooseThu":
      case "chooseSat":
        saturday = b.id === "chooseSat";
        break;
      case "otherPath":
        booking = !booking;
        break;
    }
    if (b.isConnected) renderStage();
    if (!e.detail)
      ($("#" + b.id) || $("#stage button") || $("#nextStep")).focus({ preventScroll: true });
  };
  renderStage();
  function arrows(e, i, length, go) {
    let d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!d) return;
    e.preventDefault();
    go((i + d + length) % length);
  }
  const services = [
    [
      "insta",
      "Comments",
      "Start",
      "Instagram · Pottery studio",
      "Turn a comment into a DM.",
      "When’s your next pottery night?",
      "Hi! You asked about pottery night on our reel. Friday’s class starts at 7. How many spots do you need?",
      "A comment on your post starts a private conversation about a specific class.",
    ],
    [
      "users",
      "Qualify",
      "Qualify",
      "Website chat · B2B software",
      "Find out who needs a demo.",
      "Can we move 40 reps off spreadsheets?",
      "Yes. Do all 40 need to edit deals, or do some just need reports?",
      "Your rep knows which features to show before the first call.",
    ],
    [
      "mic",
      "Voice",
      "Listen",
      "WhatsApp · Event catering",
      "Hear the detail in a voice note.",
      "We’re feeding 30, but there’s no kitchen at the venue.",
      "The picnic boxes arrive ready to serve. Would you like the menu for 30?",
      "The agent uses a detail from the recording to narrow down the options.",
    ],
    [
      "money",
      "Price",
      "Explain",
      "Messenger · Home cleaning",
      "Explain the price difference.",
      "Why is the first clean $60 more?",
      "The first visit includes baseboards, doors and cabinet fronts. Would you like the full checklist?",
      "Your agent draws on your service checklist to explain the extra cost.",
    ],
    [
      "tag",
      "Products",
      "Match",
      "Website chat · Luggage store",
      "Help them pick the right bag.",
      "I only pack for two nights. Do I need the 40L?",
      "I’d go with the 28L. It has a separate shoe pocket and room for two outfits.",
      "The agent can send a direct link to the recommended product.",
    ],
    [
      "clock",
      "Follow-up",
      "Resume",
      "SMS · Wedding photographer",
      "Keep a promise to follow up.",
      "Can you check back Friday? We’ll have our venue by then.",
      "How did the venue search go? Want to look at coverage for your September date?",
      "A scheduled message brings the couple back to their original question.",
    ],
    [
      "calendar",
      "Booking",
      "Book",
      "Instagram · Pilates studio",
      "Put a first visit on the calendar.",
      "I’m new. Can I come after work?",
      "I have two beginner spots this week. Would Tuesday at 6 or Thursday at 7 work?",
      "The agent checks your calendar and books the time they choose.",
    ],
    [
      "headset",
      "Handoff",
      "Handoff",
      "WhatsApp · Custom furniture",
      "Bring in the right person.",
      "Can you make that oak table 14 feet long?",
      "I’ll ask the workshop to confirm. I’ll include the photo and the length you need.",
      "The agent pauses and sends your team a summary so the buyer can skip the recap.",
    ],
  ];
  let active = -1,
    angle = 0;
  $("#nodes").innerHTML = services
    .map(
      (s, i) =>
        '<button aria-pressed="' +
        (i === 0) +
        '" aria-label="' +
        s[1] +
        " · " +
        s[3] +
        '" data-service="' +
        i +
        '" style="left:' +
        (50 + 40 * Math.sin((i * Math.PI) / 4)) +
        "%;top:" +
        (50 - 40 * Math.cos((i * Math.PI) / 4)) +
        '%"><span>' +
        svg(s[0]) +
        "</span><b>" +
        s[1] +
        "</b></button>",
    )
    .join("");
  function rotateTo(degrees) {
    angle += ((((degrees - angle) % 360) + 540) % 360) - 180;
    $(".hand").style.transform = "rotate(calc(" + angle + "deg + var(--turn,0deg)))";
  }
  $("#work").innerHTML = services
    .map(
      (s) =>
        "<div><small>" +
        s[3] +
        "</small><h3>" +
        s[4] +
        '</h3><div class="exchange"><div class="say buyer"><span class="sr">Customer. </span>' +
        s[5] +
        '</div><div class="say agent"><span class="sr">AI sales agent. </span>' +
        s[6] +
        "</div></div><p>" +
        s[7] +
        "</p></div>",
    )
    .join("");
  function pick(i, snap = true) {
    if (snap) rotateTo(i * 45);
    if (active === i && $("#work").children.length) return;
    active = i;
    const s = services[i];
    all("[data-service]").forEach((el, j) => el.setAttribute("aria-pressed", String(j === i)));
    $("#number").textContent = "0" + (i + 1);
    $("#job").textContent = s[2];
    all("#work>div").forEach((panel, j) => {
      panel.classList.toggle("slidein", i === j);
      panel.setAttribute("aria-hidden", String(i !== j));
    });
  }
  all("[data-service]").forEach((el, i) => {
    el.onclick = () => jumpService(i);
    el.onkeydown = (e) =>
      arrows(e, i, 8, (n) => {
        jumpService(n);
        all("[data-service]")[n].focus({ preventScroll: true });
      });
  });
  $(".disc").onpointermove = (e) => {
    if (e.pointerType !== "mouse" || e.buttons || (!e.movementX && !e.movementY)) return;
    if (e.target.closest("button")) {
      mousePick = true;
      pick(+e.target.closest("button").dataset.service);
      return;
    }
    const d = $(".disc").getBoundingClientRect(),
      x = e.clientX - d.left - d.width / 2,
      y = e.clientY - d.top - d.height / 2;
    if (Math.hypot(x, y) < d.width * 0.16 || Math.hypot(x, y) > d.width * 0.495) return;
    mousePick = true;
    const a = ((Math.atan2(y, x) * 180) / Math.PI + 450 - turn) % 360;
    rotateTo(a);
    pick(Math.round(a / 45) % 8, false);
  };
  $(".disc").onpointerleave = () => rotateTo(active * 45);
  $("#backService").onclick = () => jumpService((active + 7) % 8);
  $("#nextService").onclick = () => jumpService((active + 1) % 8);
  pick(0);

  const root = document.documentElement,
    hero = $("#hero"),
    pair = $(".ring-pair"),
    film = $(".film"),
    heading = $(".demoheading"),
    iris = $(".iris"),
    example = $("#example"),
    dial = $(".disc"),
    pin = $(".service-pin"),
    work = $("#work");
  const clamp = (t) => Math.max(0, Math.min(t, 1));
  function ease(a, b, x) {
    const t = clamp((x - a) / (b - a));
    return t * t * (3 - 2 * t);
  }
  const mix = (a, b, t) => a + (b - a) * t;
  const set = (el, name, value) => el.style.setProperty("--" + name, value);
  const segments = [0, 0.235, 0.46, 0.72, 1];
  let scene = null,
    turn = 0,
    mousePick = false,
    scrollAt = -1,
    request = 0;
  function frame(track, pinned) {
    const height = pinned.offsetHeight;
    const start = track.getBoundingClientRect().top + scrollY - $("header").offsetHeight;
    return { start, height, travel: track.offsetHeight - height };
  }
  function measure() {
    cancelAnimationFrame(request);
    request = 0;
    const enabled = !reduced.matches && innerHeight >= 600;
    root.classList.toggle("motion", enabled);
    const rail = $(".rail");
    if (reduced.matches) rail.pauseAnimations();
    else rail.unpauseAnimations();
    if (!enabled) {
      scene = null;
      turn = 0;
      example.inert = false;
      heading.inert = false;
      for (const el of [
        pair,
        heading,
        iris,
        example,
        dial,
        pin,
        work,
        $(".detail"),
        $(".wheelheading"),
        $(".pathway"),
        ...all(".cases>article"),
      ])
        el.removeAttribute("style");
      rotateTo(active * 45);
      paint();
      return;
    }
    const campaign = frame($("#story"), film),
      wheel = frame($("#services"), pin);
    const pre = $("#campaign").offsetTop;
    const size = innerWidth,
      small = size <= 850;
    const startSize = $(".circle-section").offsetWidth;
    const endSize = Math.min(size * (small ? 1.04 : 0.56), campaign.height * 0.93, 940);

    const ox = dial.offsetLeft + dial.offsetWidth * 0.5 - innerWidth * 0.5,
      oy = dial.offsetTop + dial.offsetHeight * 0.5 - wheel.height * 0.5;
    set(pin, "origin-x", ox + "px");
    set(pin, "origin-y", oy + "px");
    scene = {
      campaign,
      wheel,
      pre,
      small,
      from: hero.offsetHeight * 0.5,
      to: $("header").offsetHeight + campaign.height * 0.5,
      radiusRatio: endSize / startSize,
      offset: parseFloat(getComputedStyle($(".circle-section")).top),
      results: $("#results").getBoundingClientRect().top + scrollY,
      ox,
      oy,
    };
    paint();
  }
  function seek(track, amount) {
    window.scrollTo({ top: track.start + amount, behavior: "instant" });
    paint();
  }
  function jumpService(i) {
    if (scene) seek(scene.wheel, (scene.wheel.travel * (i + 0.46)) / 8);
    else pick(i);
  }
  function playCampaign(y) {
    const { campaign: c, pre, from, to, radiusRatio, offset, small } = scene;
    const distance = y - c.start,
      intro = clamp(distance / pre);
    const approach = clamp(y / c.start),
      closing = ease(0.18, 1, approach);
    const reveal = ease(0.36, 0.97, intro),
      out = ease(0.31, 0.62, intro);
    const ringSize =
      mix(1, radiusRatio, closing) * (1 + 0.095 * ease(0.0, 0.45, intro) + 1.9 * out);
    pair.style.transform =
      "translate(-50%,-50%) translateY(" +
      (y + mix(from, to, closing)) +
      "px) rotate(" +
      -45 * (1 - ease(0, 0.85, approach)) +
      "deg) scale(" +
      ringSize +
      ")";
    set(pair, "merge", offset * closing + "px");
    pair.style.opacity = 1 - ease(0.49, 0.75, intro);
    $(".pathway").style.transform =
      "translateY(" + -approach * 6 + "svh) scale(" + (1 - 0.105 * approach) + ")";
    const appear = ease(-0.87, -0.04, distance / c.height);
    heading.style.transform =
      "scale(" + (0.69 + appear * 0.31 + 0.045 * ease(0, 0.36, intro) + out * 0.38) + ")";
    heading.style.opacity = appear * (1 - out);
    iris.style.transform = "scale(" + reveal + ")";
    const enter = ease(0.56, 1, intro);
    example.style.opacity = enter;
    example.style.transform =
      enter >= 1
        ? "none"
        : "translateY(" + (1 - enter) * 40 + "px) scale(" + (0.72 + 0.28 * enter) + ")";
    example.style.pointerEvents = enter < 0.72 ? "none" : "";
    const t = clamp((distance - pre) / (c.travel - pre));
    const next = t < segments[1] ? 0 : t < segments[2] ? 1 : t < segments[3] ? 2 : 3;
    const f = clamp((t - segments[next]) / (segments[next + 1] - segments[next]));
    set(example, "read", t);
    set(example, "float", (0.5 - f) * (small ? 7 : 15) + "px");
    if (next !== step) {
      step = next;
      renderStage();
    }
  }
  function playWheel(y) {
    const { wheel: w, small, ox, oy } = scene;
    const d = y - w.start,
      t = clamp(d / w.travel) * 8;
    const arrive = ease(-0.92, -0.03, d / w.height),
      leave = ease(7.57, 8, t);
    const next = Math.min(7, Math.floor(t));
    const edge = Math.min(7, Math.max(1, Math.round(t)));
    const transition = edge - 1 + ease(edge - 0.43, edge + 0.36, t);
    turn = -45 * transition - 75 * (1 - arrive) - 38 * leave;
    set(dial, "turn", turn + "deg");
    dial.style.transform =
      "translate(" +
      -ox * (1 - arrive) * 0.7 +
      "px," +
      -oy * (1 - arrive) * 0.4 +
      "px) scale(" +
      (1 + (1 - arrive) * 1.55 + 0.74 * leave) +
      ")";
    dial.style.opacity = ease(0.04, 0.65, arrive);
    const opacity = ease(0.78, 0.99, arrive) * (1 - leave);
    $(".wheelheading").style.opacity = opacity;
    $(".wheelheading").style.transform = "translateY(" + -24 * (1 - arrive) + "px)";
    $(".detail").style.opacity = opacity;
    $(".detail").style.transform = "translateY(" + 40 * (1 - arrive) + "px)";
    set(pin, "wipe", leave);
    if (!mousePick || y !== scrollAt) {
      mousePick = false;
      if (next !== active) pick(next);
    }
    const proof = ease(7.86, 8, t);
    set($("#results"), "proof", proof);
    $("#results .wrap").classList.toggle("ready", proof > 0.8);
    const progress = clamp((y + innerHeight - scene.results) / innerHeight);
    all(".cases>article").forEach((el, i) =>
      set(el, "lift", (1 - ease(0.12, 0.9, progress)) * (small ? 20 : 36 + i * 38) + "px"),
    );
  }
  function paint() {
    request = 0;
    $("header").classList.toggle("under", scrollY > 12);
    if (!scene) return;
    playCampaign(scrollY);
    playWheel(scrollY);
    scrollAt = scrollY;
  }
  document.addEventListener("focusin", (event) => {
    if (!event.target.closest(".service-trigger, #service-dropdown")) {
      $("#service-dropdown")?.hidePopover?.();
    }
    if (!scene || !event.target.matches(":focus-visible")) return;
    const { campaign: c, wheel: w, pre } = scene;
    if (
      example.contains(event.target) &&
      (scrollY < c.start + pre - 1 || scrollY > c.start + c.travel + 1)
    )
      showStep(step);
    if (
      pin.contains(event.target) &&
      (scrollY < w.start - 1 || scrollY > w.start + w.travel * 0.94)
    )
      jumpService(active);
    if ($("#results").contains(event.target) && scrollY < w.start + w.travel)
      $("#results").scrollIntoView({ behavior: "instant" });
  });
  function schedule() {
    if (!request) request = requestAnimationFrame(paint);
  }
  addEventListener("scroll", schedule, { passive: true });
  addEventListener("resize", measure);
  addEventListener("pageshow", measure);
  reduced.addEventListener("change", measure);
  measure();
  document.fonts.ready.then(measure);
})();
