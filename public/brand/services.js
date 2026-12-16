/* These two customer journeys are simulations. The examples submit no data. */
(() => {
  const $ = (s) => document.querySelector(s),
    all = (s) => [...document.querySelectorAll(s)];
  const svg = (name) =>
    '<svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-' +
    name +
    '"/></svg>';
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  $("#openMenu").onclick = () => $("#menu").showModal();
  $("#menu").onclick = (e) => {
    if (e.target.closest("button,a") || e.target === $("#menu"))
      $("#menu").close();
  };
  let step = 0;
  const chapters = [
    [
      "Attract · Customer research",
      "What nearly lost you the order?",
      "A checkout survey reveals a surprise. Customers who wanted to try one box thought they’d be signing up for a weekly delivery.",
      "AI groups similar replies. Your strategist checks the comments and finds the first message to test.",
    ],
    [
      "Attract · Ads & landing pages",
      "Put the answer in the ad.",
      "Your team films five dinners going into one box. The Instagram ad and the landing page promise the same thing.",
      "Pick five meals. Pay once. Order again whenever you like.",
    ],
    [
      "Engage · Conversational AI",
      "Help her pick all five.",
      "A shopper messages you from the ad. Your AI agent checks this week’s menu and sends her a link with the vegetarian filter already on.",
      "She goes straight to the meals she can eat.",
    ],
    [
      "Convert · Checkout & follow-up",
      "Invite her back on her terms.",
      "When she pays, your CRM stops the checkout reminders. A week later, an email offers her the same five meals or a fresh menu.",
      "Her feedback goes into the next round of customer research.",
    ],
  ];
  function chapter() {
    return chapters[step];
  }
  const screens = [
    '<div class="sheethead"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-survey"/></svg> Customer survey<small>After checkout</small></div><div class="svbody"><strong>What almost stopped you from ordering?</strong><blockquote>“I just wanted to try the food. I thought I had to <mark>sign up for every week.</mark>”</blockquote><div class="signalnote"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-spark"/></svg> <span><strong>Recurring concern</strong>Fear of a subscription</span></div></div>',
    '<div class="sheethead"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-insta"/></svg> Instagram ad<small>Sponsored</small></div><div class="adphoto"><svg class="dinners" aria-hidden="true" viewBox="0 0 360 136"><defs><g id="lunch" class="inkline"><rect x="-40" y="-49" width="80" height="104" rx="13" fill="url(#edge)"/><rect x="-40" y="-52" width="80" height="102" rx="12" fill="url(#paper)"/><rect x="-35" y="-47" width="70" height="92" rx="9" stroke="#78afd8" fill="url(#glass)"/><path d="M-30 -32q0 -9 10 -9h38" stroke="white" fill="none" stroke-width="3"/><path d="M-38 -31h76v57h-76z" fill="currentColor" stroke="none"/><path d="M-26 17h52" stroke="#add8ef" stroke-width="1.4"/><path d="M-10 9Q-18 -10 13 -21Q19 8 -10 9M-12 12Q-8 2 4 -9" stroke="white" fill="none" stroke-width="2.6"/><path d="M-13 35h26" stroke="#76accf" stroke-width="2.4"/></g></defs> <ellipse cx="180" cy="118" rx="167" ry="13" fill="url(#shadow)"/><use href="#stars" transform="translate(-2,-32) scale(.78)"/><use href="#stars" transform="translate(358,-26) scale(-.77,.77)"/><g transform="translate(68 75) rotate(-22)"><use href="#lunch" color="#79b8de"/></g><g transform="translate(292 75) rotate(22)"><use href="#lunch" color="#79b8de"/></g><g transform="translate(124 66) rotate(-11)"><use href="#lunch" color="#397bb7"/></g><g transform="translate(236 66) rotate(11)"><use href="#lunch" color="#397bb7"/></g><g transform="translate(180 63) rotate(0)"><use href="#lunch" color="#1a416e"/></g></svg></div><div class="svbody pitch"><strong>Five dinners.<br>No subscription.</strong><button type="button" data-follow class="mockcta" aria-label="Ask about the menu in this example">Ask about the menu <svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-right"/></svg></button></div>',
    '<div class="sheethead"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-chat"/></svg> Instagram DM<small>AI sales agent</small></div><div class="svbody thread"><div>Can I pick five vegetarian meals?</div><div>Yes! There are eight vegetarian options this week. You can mix and match or double up on a favorite.</div><button type="button" class="inlinecard" data-follow aria-label="See the one-time order in this example"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-bag"/></svg> <span><strong>Build a one-time box</strong>Vegetarian menu</span> <svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-right"/></svg></button></div>',
    '<div class="sheethead"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-board"/></svg> Customer record<small>CRM</small></div><div class="svbody receipt"><div class="success"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-check"/></svg></div><strong>Order confirmed</strong><span>5 dinners &nbsp; · &nbsp; One-time purchase</span><div class="follow"><small><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-mail"/></svg> A week later</small><b>Same five for next week?</b><div>Reorder your box or see what’s new on the menu.</div></div></div>',
  ];
  function scenario() {
    return '<div class="shell examplecard">' + screens[step] + "</div>";
  }
  function renderStage() {
    const c = chapter();
    $("#stage").innerHTML =
      `<div class="explain"><small>${c[0]}</small><h3>${c[1]}</h3><p>${c[2]}</p><p>${c[3]}</p></div><div class="illustration">${scenario()}</div>`;
    all("[data-step]").forEach((e, i) =>
      e.setAttribute("aria-pressed", String(i === step)),
    );
    $("#prevStep").disabled = step === 0;
    $("#nextStep").innerHTML =
      step === 3
        ? 'Replay <svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-refresh"/></svg>'
        : 'Next step <svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-right"/></svg>';
  }
  function showStep(n, align = true) {
    if (scene && align) {
      const c = scene.campaign;
      seek(
        c,
        scene.pre + (c.travel - scene.pre) * [0.09, 0.335, 0.555, 0.88][n],
      );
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
    showStep((step + 1) % 4);
  };
  $("#prevStep").onclick = () => showStep(Math.max(step - 1, 0));
  renderStage();
  document.querySelector("#service-dropdown").addEventListener("click", (e) => {
    if (e.target.closest("a")) e.currentTarget.hidePopover?.();
  });

  $("#stage").onclick = (e) => {
    if (e.target.closest("[data-follow]")) {
      showStep(step + 1);
      all("[data-step]")[step].focus({ preventScroll: true });
    }
  };
  function arrows(e, i, length, go) {
    let d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!d) return;
    e.preventDefault();
    go((i + d + length) % length);
  }
  const services = [
    [
      "survey",
      "Research",
      "Attract",
      "Attract · Customer research",
      "Why did they switch cleaners?",
      "An office cleaning company asks new clients why they switched. AI groups their survey answers. One complaint keeps coming up.",
      "“The last crew was still vacuuming when our first clients arrived.”",
      '<span><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-survey"/></svg> Survey</span><i></i><span><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-spark"/></svg> AI review</span><i></i><span><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-chat"/></svg> Insight</span>',
      "In their words",
    ],
    [
      "search",
      "Search",
      "Attract",
      "Attract · Local SEO & AI search",
      "“Office cleaners after 6 pm”",
      "Your SEO team builds a page around that search. It lists the buildings you cover, evening hours and exactly what the crew cleans.",
      "An office manager can check her postcode before asking for a quote.",
      '<span><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-search"/></svg> Search</span><i></i><span><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-site"/></svg> Local page</span><i></i><span><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-check"/></svg> Fit</span>',
      "On the page",
    ],
    [
      "ads",
      "Ads",
      "Attract",
      "Attract · Ads & creative",
      "Show what changes by 8 am.",
      "Your team tests two Google ads. A manager clicks one and lands on the page, where a short video shows a crew cleaning after closing time.",
      "“Leave at five. Come back to a spotless office.”",
      '<span><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-search"/></svg> Search</span><i></i><span><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-ads"/></svg> Google Ad</span><i></i><span><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-video"/></svg> Video</span>',
      "The ad she clicked",
    ],
    [
      "chat",
      "AI chat",
      "Engage",
      "Engage · Conversational AI",
      "“Can you start at seven?”",
      "Your AI agent checks your hours, then asks for the postcode, floor area and schedule. The manager needs three evenings a week.",
      "Your sales team gets a qualified lead with the job details attached.",
      '<span><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-chat"/></svg> Chat</span><i></i><span><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-spark"/></svg> AI agent</span><i></i><span><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-board"/></svg> CRM</span>',
      "In your CRM",
    ],
    [
      "mail",
      "Follow-up",
      "Engage",
      "Engage · Email, SMS & booking",
      "Make the visit easy.",
      "The manager wants a quote. Your agent offers two times for a walkthrough. She picks Tuesday and gets a reminder by text.",
      "The rep gets the address, the schedule and a copy of the chat.",
      '<span><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-mail"/></svg> Email</span><i></i><span><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-calendar"/></svg> Visit</span><i></i><span><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-users"/></svg> Rep</span>',
      "Before the visit",
    ],
    [
      "file",
      "Proposal",
      "Convert",
      "Convert · Proposals & CRM",
      "Get the quote out that day.",
      "After the visit, the rep records a voice note. AI drafts a proposal from your rates and the site notes. The rep checks the price and sends it.",
      "A quote for three nights a week, ready for the manager to sign.",
      '<span><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-mic"/></svg> Notes</span><i></i><span><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-file"/></svg> Quote</span><i></i><span><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-check"/></svg> Approval</span>',
      "In her inbox",
    ],
    [
      "gear",
      "Setup",
      "Convert",
      "Convert · Custom AI workflows",
      "A signature starts the job.",
      "When she signs, the CRM marks the deal won. A workflow creates the first invoice and assigns the building checklist to the crew lead.",
      "The crew lead gets the schedule and building details before the first shift.",
      '<span><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-file"/></svg> Signed</span><i></i><span><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-money"/></svg> Invoice</span><i></i><span><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-board"/></svg> Tasks</span>',
      "Before day one",
    ],
    [
      "stats",
      "Results",
      "Convert",
      "Convert · Reporting & retention",
      "Which ad won the contract?",
      "Your dashboard connects the signed contract to the search ad. After the first week, a check-in asks if the office was ready when staff arrived.",
      "Your team sees which ads brought paying clients and what to improve.",
      '<span><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-stats"/></svg> Revenue</span><i></i><span><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-mail"/></svg> Check-in</span><i></i><span><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-survey"/></svg> Survey</span>',
      "Back to research",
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
    $(".hand").style.transform =
      "rotate(calc(" + angle + "deg + var(--turn,0deg)))";
  }
  $("#work").innerHTML = services
    .map(
      (s) =>
        "<div><small>" +
        s[3] +
        "</small><h3>" +
        s[4] +
        "</h3><p>" +
        s[5] +
        '</p><div class="deliver"><b>' +
        s[8] +
        "</b><p>" +
        s[6] +
        '</p></div><div class="route" aria-hidden="true">' +
        s[7] +
        "</div></div>",
    )
    .join("");
  function pick(i, snap = true) {
    if (snap) rotateTo(i * 45);
    if (active === i && $("#work").children.length) return;
    active = i;
    const s = services[i];
    all("[data-service]").forEach((el, j) =>
      el.setAttribute("aria-pressed", String(j === i)),
    );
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
    if (
      e.pointerType !== "mouse" ||
      e.buttons ||
      (!e.movementX && !e.movementY)
    )
      return;
    if (e.target.closest("button")) {
      mousePick = true;
      pick(+e.target.closest("button").dataset.service);
      return;
    }
    const d = $(".disc").getBoundingClientRect(),
      x = e.clientX - d.left - d.width / 2,
      y = e.clientY - d.top - d.height / 2;
    if (Math.hypot(x, y) < d.width * 0.16 || Math.hypot(x, y) > d.width * 0.495)
      return;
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
    const start =
      track.getBoundingClientRect().top + scrollY - $("header").offsetHeight;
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
    const endSize = Math.min(
      size * (small ? 1.04 : 0.56),
      campaign.height * 0.93,
      940,
    );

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
      mix(1, radiusRatio, closing) *
      (1 + 0.095 * ease(0.0, 0.45, intro) + 1.9 * out);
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
      "translateY(" +
      -approach * 6 +
      "svh) scale(" +
      (1 - 0.105 * approach) +
      ")";
    const appear = ease(-0.87, -0.04, distance / c.height);
    heading.style.transform =
      "scale(" +
      (0.69 + appear * 0.31 + 0.045 * ease(0, 0.36, intro) + out * 0.38) +
      ")";
    heading.style.opacity = appear * (1 - out);
    iris.style.transform = "scale(" + reveal + ")";
    const enter = ease(0.56, 1, intro);
    example.style.opacity = enter;
    example.style.transform =
      enter >= 1
        ? "none"
        : "translateY(" +
          (1 - enter) * 40 +
          "px) scale(" +
          (0.72 + 0.28 * enter) +
          ")";
    example.style.pointerEvents = enter < 0.72 ? "none" : "";
    const t = clamp((distance - pre) / (c.travel - pre));
    const next =
      t < segments[1] ? 0 : t < segments[2] ? 1 : t < segments[3] ? 2 : 3;
    const f = clamp(
      (t - segments[next]) / (segments[next + 1] - segments[next]),
    );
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
    $(".wheelheading").style.transform =
      "translateY(" + -24 * (1 - arrive) + "px)";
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
      set(
        el,
        "lift",
        (1 - ease(0.12, 0.9, progress)) * (small ? 20 : 36 + i * 38) + "px",
      ),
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

  const groups = all(".directory details"),
    expand = $("#expandAll");
  function directoryState() {
    const open = groups.every((el) => el.open);
    expand.setAttribute("aria-expanded", String(open));
    expand.innerHTML = open
      ? "Collapse all " + svg("x")
      : "Show all services " + svg("down");
  }
  expand.onclick = () => {
    let open = expand.getAttribute("aria-expanded") !== "true";
    for (const d of groups) d.open = open;
    directoryState();
  };
  for (const d of groups) d.addEventListener("toggle", directoryState);
})();
