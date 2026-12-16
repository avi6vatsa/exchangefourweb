/* Native scroll drives the campaign and service wheel. */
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
  const coffee =
    `<svg viewBox="0 0 390 170" role="img" aria-label="Three small sample bags of coffee illustrated in blue, ivory and navy"><defs>
<linearGradient id="cream" x1="0" x2="1" y1="0" y2="0"><stop stop-color="#b0cce3"/><stop offset=".1" stop-color="#ebf5ff"/><stop offset=".45" stop-color="#ffffff"/><stop offset=".94" stop-color="#e2effb"/><stop offset="1" stop-color="#91b7da"/></linearGradient>
<g id="beans" fill="currentColor"><ellipse rx="6" ry="9"/><path d="M-1 -9Q-5 0 1 2Q3 3 1 9" fill="none" stroke="#709fc6" stroke-width="1.4"/></g></defs>
<ellipse cx="194" cy="148" rx="154" ry="18" fill="url(#shadow)"/>` +
    [0, 2, 1]
      .map(
        (
          i,
        ) => `<g transform="translate(${71 + i * 81} ${i === 1 ? 9 : 21}) rotate(${(i - 1) * 8} 44 120)" class="art">
<path d="M2 4L90 4 86 18 93 130 74 139 8 136 0 130 6 26Z" fill="${["url(#bright)", "url(#cream)", "url(#blue)"][i]}" stroke="#284f79" stroke-width=".9"/>
<path d="M86 19L93 130 77 136Z" fill="#163960" opacity=".4"/><path d="M3 11H87M7 18H84M3 125H79" stroke="#9abddd" fill="none"/>
<g fill="${i === 1 ? "#214874" : "#ffffff"}" text-anchor="middle">
<circle cx="42" cy="60" r="19" opacity=".3"/><path d="M5 75L22 59L33 69L46 51L79 77L53 68L46 61L37 74 24 69Z"/>
<text x="42" y="38" font-size="7" font-family="E4" letter-spacing="1.6" font-weight="700">FLIGHT 0${i + 1}</text>
<text x="42" y="93" font-weight="600" font-family="E4" font-size="13">${["Guatemala", "Colombia", "Brazil"][i]}</text>
<text x="42" y="109" font-family="ui-monospace,monospace" font-size="7" letter-spacing="1.6">4 OZ</text></g></g>`,
      )
      .join("") +
    `<g color="#254f79"><use href="#beans" transform="translate(48 137) rotate(53)"/><use href="#beans" transform="translate(61 148) rotate(108)"/><use href="#beans" transform="translate(341 147) rotate(67)"/></g></svg>`;
  let step = 0,
    grind = "",
    added = false,
    reply = 0;
  const answers = [
    [
      "JR",
      "I’ve spent $22 on a bag I didn’t like before. <mark>How do I know I’ll like this one?</mark>",
    ],
    [
      "AL",
      "The label said peach. I just wanted to <mark>try a cup before I bought a whole bag.</mark>",
    ],
    ["MK", "I was torn between two roasts. <mark>I wished I could try a little of each.</mark>"],
  ];
  const chapters = [
    [
      "Attract",
      "Why did buyers hesitate?",
      "Your Exchange Four strategist asks customers what nearly stopped them from buying. AI groups similar replies so the strategist can spot patterns.",
      "For these shoppers, buying a whole bag based on the description felt like a gamble.",
    ],
    [
      "Attract",
      "Give them a taste first.",
      "Your strategist checks the margins with you on a three-bag tasting flight. The creative team makes a video ad and builds a page where people can order.",
      "Shoppers who click the ad can choose their beans or ask the AI sales agent for a recommendation.",
    ],
    [
      "Engage",
      "Help them pick a roast.",
      "Your AI sales agent uses your product details to match a coffee to the shopper’s taste and the way they brew it.",
      "Once the shopper chooses a brewing method, the agent recommends a grind and puts the order together.",
    ],
    [
      "Convert",
      "Which customers came back?",
      "Your store records the first order. A follow-up asks which coffee they liked best and links them straight to a full bag.",
      "Your media buyer checks the margin on both orders before recommending a bigger ad budget.",
    ],
  ];
  function scenario() {
    if (step === 0)
      return `<div class="survey shell"><div class="sheethead"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-survey"/></svg> Post-purchase survey <small>0${reply + 1} / 03</small></div>
<div class="paperpart"><strong>What almost stopped you from ordering?</strong>
<blockquote>“${answers[reply][1]}”</blockquote><div class="person"><span>${answers[reply][0]}</span>First-time buyer<button id="nextSurvey" aria-label="Next survey response" class="round"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-right"/></svg></button></div></div>
<div class="notebox"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-spark"/></svg> <div><b>Recurring concern</b><p>Buying a full bag before tasting it.</p></div></div></div>`;
    if (step === 1)
      return `<div class="shell ad"><div class="sheethead"><span class="monogram"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-bag"/></svg></span>Hilltop Coffee<small>Sponsored</small></div><div class="adart"><h3>Taste all three.<br>Pick your favorite.</h3>${coffee}</div><div class="buybar"><div><b>The Chocolate Flight</b><p>3 × 4 oz &nbsp; · &nbsp; $18</p></div><button class="btn black" id="ask">Help me choose <svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-chat"/></svg></button></div></div>`;
    if (step === 2)
      return `<div class="shell chatbox"><div class="sheethead"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-spark"/></svg> Hilltop Coffee <small>AI sales agent</small></div>
<div class="bubbles"><div class="customer">I like dark coffee, but nothing bitter. What would you try?</div><div class="bot">Try the Chocolate Flight. Three smooth, medium-dark roasts. How do you brew at home?</div>
${grind ? '<button class="customer" id="change">' + grind + ' &nbsp; ↺</button><div class="bot slidein">' + (grind === "French press" ? "I’d go with a coarse grind for a French press." : "I’d use a fine grind for espresso.") + " Want all three ground that way?</div>" : ""}
${!grind ? '<div class="responses"><button data-grind="French press">French press</button><button data-grind="Espresso">Espresso</button></div>' : added ? '<div class="cartline slidein"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-check"/></svg> Flight added · ' + (grind === "French press" ? "coarse" : "fine") + " grind · $18</div>" : '<button class="addcart" id="add">Add flight to cart · $18 <svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-bag"/></svg></button>'}</div></div>`;
    return `<div class="shell track"><div class="sheethead"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-stats"/></svg> Flight campaign <small><span class="sample">Example · </span>60 days</small></div><div class="chartbody"><b>64 first orders</b><div class="bar"><i></i></div><b>26 full-bag orders</b><div class="bar"><i style="width:40.625%"></i></div>
<div class="percent"><span>41%</span><p>of sample buyers returned for a full bag.</p></div></div>
<div class="notebox"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-mail"/></svg> <div><b>Follow-up after delivery</b><p>“Which bag did you finish first? ${added ? "Get a pound in the same " + (grind === "French press" ? "coarse" : "fine") + " grind." : "Get a full pound of your favorite."}”</p></div></div></div>`;
  }
  function renderStage() {
    const c = chapters[step];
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
      manualChat = false;
      reply = 0;
      grind = "";
      added = false;
    }
    showStep((step + 1) % 4);
  };
  $("#prevStep").onclick = () => showStep(Math.max(step - 1, 0));
  $("#stage").onclick = (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.id === "nextSurvey") {
      reply = (reply + 1) % answers.length;
      const parts = document.createElement("div");
      parts.innerHTML = scenario();
      for (const sel of [".sheethead small", "blockquote", ".person span"]) {
        const node = $(".survey " + sel);
        node.innerHTML = parts.querySelector(sel).innerHTML;
      }
      return;
    }
    if (b.id === "ask") {
      showStep(2);
      $('[data-step="2"]').focus({ preventScroll: true });
      return;
    }
    manualChat = true;
    if (b.id === "change") {
      grind = "";
      added = false;
    }
    if (b.dataset.grind) {
      grind = b.dataset.grind;
      added = false;
    }
    if (b.id === "add") added = true;
    $(".illustration").innerHTML = scenario();
    const target = added ? $("#nextStep") : grind ? $("#add") : $("[data-grind]");
    if (!e.detail) target.focus({ preventScroll: true });
    if (!scene && target.getBoundingClientRect().bottom > innerHeight - 10)
      target.scrollIntoView({ block: "nearest" });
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
      "survey",
      "Research",
      "Attract",
      "Customer research & strategy",
      "Why did your last ten customers choose you?",
      "Your strategist interviews buyers and checks competitors’ offers. AI groups the answers by what mattered most, so your team can test a specific reason to buy.",
      "A customer profile, offer and campaign brief built from the findings.",
    ],
    [
      "search",
      "Search",
      "Attract",
      "SEO & AI search",
      "Where do buyers look for you?",
      "Your search team checks Google results, local listings and answers from AI tools. Writers build useful pages around the questions buyers ask before they call.",
      "A search plan, improved listings and pages tied to calls or enquiries.",
    ],
    [
      "ads",
      "Ads",
      "Attract",
      "Paid media & outreach",
      "Which campaigns earn another dollar?",
      "Your media buyer tests ads on channels such as Google, Meta and TikTok. For B2B, your team can also reach target accounts through email and LinkedIn.",
      "Campaigns with spending limits and a view of qualified leads or sales by source.",
    ],
    [
      "video",
      "Creative",
      "Engage",
      "Content & video",
      "What do buyers need to see?",
      "Your creative team turns a common sales question into a script, edits a product demonstration and adapts the footage for ads, social posts and email.",
      "Finished videos, ads and copy ready for your approval.",
    ],
    [
      "chat",
      "AI agents",
      "Engage",
      "Calls, chat & DMs",
      "Who answers after hours?",
      "Your AI agents handle product questions, qualify enquiries and arrange bookings on the phone, your website and in messages. Exceptions go to a person.",
      "A shared inbox with conversation summaries, assigned follow-ups and booking details.",
    ],
    [
      "mail",
      "Follow-up",
      "Engage",
      "Email & retention",
      "Who’s ready to order again?",
      "Your team builds email and SMS follow-up around a buyer’s last action. Someone who just paid leaves the cart sequence and gets help using their purchase.",
      "Welcome messages, reorder reminders, review requests and win-back campaigns.",
    ],
    [
      "site",
      "Websites",
      "Convert",
      "Websites & funnels",
      "Where do buyers get stuck?",
      "Your designers follow the path from an ad to an order or a quote. They test a clearer offer, a shorter form or a checkout with fewer steps.",
      "Landing pages, stores and forms measured against completed purchases or enquiries.",
    ],
    [
      "stats",
      "Revenue",
      "Convert",
      "CRM & revenue tracking",
      "Which leads turn into revenue?",
      "Your team connects campaigns to your CRM and store. Each qualified enquiry has an owner. Quotes, signed agreements and paid invoices stay separate.",
      "A sales pipeline and reporting that distinguishes first purchases from repeat revenue.",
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
        "</h3><p>" +
        s[5] +
        '</p><div class="deliver"><b>You get</b><p>' +
        s[6] +
        "</p></div></div>",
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
  const segments = [0, 0.235, 0.445, 0.77, 1];
  let scene = null,
    turn = 0,
    mousePick = false,
    scrollAt = -1,
    request = 0,
    manualChat = false;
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
        ...all(".cases>a"),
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
    if (!manualChat) {
      const before = grind,
        wasAdded = added;
      grind = t >= 0.58 ? "French press" : "";
      added = t >= 0.675;
      if (step === 2 && next === 2 && (before !== grind || wasAdded !== added)) {
        const holder = document.createElement("div");
        holder.innerHTML = scenario();
        const bubbles = $(".bubbles"),
          fresh = holder.querySelector(".bubbles");
        while (bubbles.children.length > 2) bubbles.lastElementChild.remove();
        for (const el of [...fresh.children].slice(2)) bubbles.append(el);
      }
    }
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
    all(".cases>a").forEach((el, i) =>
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
