/* Native scroll drives the sample job and workflow wheel. */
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
    missing = false,
    phase = 0,
    resolved = false,
    manualApproval = false;
  const chapters = [
    [
      "Sample job &nbsp; / &nbsp; Gmail",
      "An after-hours quote request.",
      "Dana needs window decals before her bakery opens on Friday. AI reads her email, spots the deadline and saves the artwork.",
      "By the time you open the shop, the job is already on your board.",
    ],
    [
      "Sample job &nbsp; / &nbsp; Trello",
      "The job card fills itself in.",
      "AI pulls the size, quantity and due date into Trello. Your scheduler checks Thursday’s availability before anyone promises an install.",
      "The artwork and original email stay with the job, ready for the installer.",
    ],
    [
      "Sample job &nbsp; / &nbsp; Xero",
      "You get the final say on price.",
      "Your price list sets the total. Once your team confirms Thursday, you review the $400 quote and approve it for Dana.",
      "Once Dana accepts, she gets a link to pay the 50% deposit.",
    ],
    [
      "Sample job &nbsp; / &nbsp; Stripe",
      "The deposit puts the job in motion.",
      "Dana pays $200 through Stripe. Xero records the deposit, Trello moves the job to production and your installer gets the details.",
      "The balance stays open in Xero. No one has to chase a payment receipt.",
    ],
  ];
  const paused = [
    [
      "Sample job &nbsp; / &nbsp; Gmail",
      "One detail is missing.",
      "Dana attached her artwork and told you when she needs the decals. She left out the size.",
      "Scroll to see where the workflow stops and how it gets the answer.",
    ],
    [
      "Sample job &nbsp; / &nbsp; Trello",
      "The job card flags the gap.",
      "AI saves the details Dana did send and marks the size as missing. It drafts one question for your team to review.",
      "The quote stays on hold until Dana replies.",
    ],
    [
      "Sample job &nbsp; / &nbsp; Xero",
      "The quote can wait.",
      "Without dimensions, the workflow can’t look up the right price. Your team gets a draft reply to approve.",
      "Try adding Dana’s reply to see the quote pick up where it left off.",
    ],
    [
      "Sample job &nbsp; / &nbsp; Stripe",
      "No price. No payment link.",
      "The job stays in Trello with the missing size flagged. Dana won’t get a payment request for a job you haven’t priced.",
      "Add Dana’s reply to resume the workflow at the quote.",
    ],
  ];
  function quoteState() {
    if (phase === 2)
      return '<span><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-check"/></svg> Dana accepted · Deposit link sent</span>';
    if (phase === 1 || manualApproval)
      return '<span><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-send"/></svg> Approved and sent to Dana</span>';
    return '<button id="approveQuote">Approve quote <svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-right"/></svg></button>';
  }
  function scenario() {
    const head = (icon, name, status) =>
      '<div class="sheethead">' + svg(icon) + name + "<small>" + status + "</small></div>";
    const line = (k, v) => '<div class="field"><span>' + k + "</span><b>" + v + "</b></div>";
    const card = (cls, header, body, foot = "") =>
      '<div class="shell flowcard ' +
      cls +
      '">' +
      header +
      '<div class="flowbody">' +
      body +
      "</div>" +
      foot +
      "</div>";
    const waiting =
      '<div class="wait"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-clock"/></svg> Waiting for size</div>';
    const confirm =
      '<button class="confirm" id="resolveSize">Add Dana’s reply <svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-right"/></svg></button>';
    if (step === 0)
      return card(
        "email",
        head("mail", "Inbox", "After hours"),
        '<div class="byline"><div class="monogram">DR</div><div><strong>Dana Reyes</strong><div>Juniper Bakery</div></div></div>' +
          '<div class="subject">Window decals for our opening</div><div class="copy">Hi! Could you quote <mark>two window decals</mark>' +
          (missing ? "" : ", <mark>24 × 36 inches</mark> each") +
          "? We open on Friday and need them <mark>installed by Thursday</mark>. Artwork attached. Thanks!</div>" +
          '<div class="attachment"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-attach"/></svg> Juniper-logo.pdf</div>',
        '<button id="toggleSize" aria-pressed="' +
          missing +
          '"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-refresh"/></svg> ' +
          (missing ? "Put the size back" : "Try it without the size") +
          "</button>",
      );
    if (step === 1)
      return card(
        "job",
        head("board", "Trello", "New job"),
        '<div class="client">Juniper Bakery</div><div class="subtitle">Window decals</div>' +
          '<div class="fields">' +
          line("Quantity", "2 decals") +
          line("Size", missing ? '<span class="flag">Missing</span>' : "24 × 36 in") +
          line("Install by", "Thursday") +
          line("Artwork", "Juniper-logo.pdf") +
          "</div>",
        missing
          ? '<div class="flowbar"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-chat"/></svg> <div><b>Draft reply</b><br>“What size should each decal be?”</div></div>'
          : '<div class="flowbar"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-calendar"/></svg> <div><b>For your scheduler</b><br>Check Thursday’s install slot.</div></div>',
      );
    if (missing)
      return card(
        "hold",
        head("clock", step === 2 ? "Quote paused" : "Payment paused", "On hold"),
        '<div class="client">Juniper Bakery</div><div class="subtitle">Window decals</div>' +
          waiting +
          '<div class="draft"><b>Reply for review</b><div>Hi Dana, what size should each decal be? Once we have that, we can price the job.</div></div>',
        confirm,
      );
    if (step === 2)
      return card(
        "estimate",
        head("file", "Xero quote", "Sample pricing"),
        '<div class="client">' +
          (resolved ? "Dana replied “24 × 36 inches”" : "Juniper Bakery") +
          '</div><div class="slot"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-check"/></svg> Thursday install confirmed</div>' +
          '<div class="fields">' +
          line("2 decals × $150", "$300") +
          line("Installation", "$100") +
          "</div>" +
          '<div class="due"><b>Total</b><strong>$400</strong></div>' +
          line("50% deposit", "$200"),
        '<div class="qstatus">' + quoteState() + "</div>",
      );
    return card(
      "paid",
      head("money", "Stripe", "Payment received"),
      '<div class="checkseal"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-check"/></svg></div><div class="received">$200 paid</div><div class="subtitle">Juniper Bakery · 50% deposit</div>' +
        '<div class="posted">' +
        [
          "<b>Xero</b> · $200 balance due",
          "<b>Trello</b> · Moved to production",
          "<b>Installer</b> · Artwork and job details sent",
        ]
          .map(
            (text, i) =>
              '<div style="--n:' +
              i +
              '"><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-check"/></svg> <span>' +
              text +
              "</span></div>",
          )
          .join("") +
        "</div>",
    );
  }
  function renderStage() {
    const c = (missing ? paused : chapters)[step];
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
    phase = 0;
    manualApproval = false;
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
      missing = false;
      resolved = false;
      manualApproval = false;
      phase = 0;
    }
    showStep((step + 1) % 4);
  };
  $("#prevStep").onclick = () => showStep(Math.max(step - 1, 0));
  $("#stage").onclick = (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.id === "toggleSize") {
      missing = !missing;
      resolved = false;
      manualApproval = false;
      renderStage();
      if (!e.detail) $("#toggleSize").focus({ preventScroll: true });
    } else if (b.id === "resolveSize") {
      missing = false;
      resolved = true;
      manualApproval = false;
      phase = 0;
      showStep(2);
      if (!$("#approveQuote")) renderStage();
      if (!e.detail) $("#approveQuote").focus({ preventScroll: true });
    } else if (b.id === "approveQuote") {
      manualApproval = true;
      $(".qstatus").innerHTML = quoteState();
      if (!e.detail) $("#nextStep").focus({ preventScroll: true });
    }
  };
  $("#altRoute").onclick = (e) => {
    e.preventDefault();
    missing = true;
    resolved = false;
    phase = 0;
    manualApproval = false;
    showStep(0);
    if (!$("#toggleSize") || $("#toggleSize").getAttribute("aria-pressed") !== "true")
      renderStage();
    if (!e.detail) $('[data-step="0"]').focus({ preventScroll: true });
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
      "chat",
      "Leads",
      "Sales",
      "WhatsApp qualification",
      "Who’s ready for a call?",
      "A buyer asks about pricing on WhatsApp. Your AI agent answers, asks about timing and budget, then flags the conversation for a salesperson when there’s a fit.",
      "A short list of people to call, with their answers attached.",
      '<span><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-chat"/></svg> WhatsApp</span><i></i><span><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-spark"/></svg> AI questions</span><i></i><span><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-users"/></svg> Sales rep</span>',
    ],
    [
      "mic",
      "Proposals",
      "Sales",
      "Call to proposal",
      "Your proposal starts on the call.",
      "When the call ends, AI pulls the goals, scope and next steps from the transcript. It fills in your proposal template and flags anything you didn’t agree on.",
      "A draft to review while the conversation is still fresh.",
      '<span><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-mic"/></svg> Sales call</span><i></i><span><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-spark"/></svg> AI draft</span><i></i><span><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-file"/></svg> Proposal</span>',
    ],
    [
      "mail",
      "Inbox",
      "Service",
      "Email triage",
      "Open your inbox to drafts.",
      "A customer asks to change an order. AI sorts the email, drafts a reply and sends it to your phone for approval. You can edit, send or reject it.",
      "A reply ready for your sign-off, with the original email beside it.",
      '<span><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-mail"/></svg> Gmail</span><i></i><span><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-spark"/></svg> AI reply</span><i></i><span><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-check"/></svg> You approve</span>',
    ],
    [
      "calendar",
      "Bookings",
      "Service",
      "Booking updates",
      "One new date, everywhere.",
      "A client moves their appointment in Calendly. The workflow updates your CRM, sends a confirmation and moves the reminder to the new date.",
      "A current calendar and a client who knows when to show up.",
      '<span><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-calendar"/></svg> Calendly</span><i></i><span><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-board"/></svg> CRM</span><i></i><span><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-chat"/></svg> SMS</span>',
    ],
    [
      "search",
      "Answers",
      "Team",
      "Internal knowledge",
      "“Where’s the latest price list?”",
      "Ask in chat. AI searches the Drive folders your team has access to and points to the document it used. If two prices conflict, it flags both.",
      "An answer your team can check against the source.",
      '<span><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-chat"/></svg> Question</span><i></i><span><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-search"/></svg> Drive search</span><i></i><span><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-file"/></svg> Source</span>',
    ],
    [
      "ads",
      "Ad ideas",
      "Creative",
      "Ad research",
      "What haven’t your competitors tried?",
      "Pick your competitors. AI groups their live Meta ads by audience, promise and opening line, then drafts ideas around questions those ads leave unanswered.",
      "New ad concepts alongside the research behind them.",
      '<span><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-ads"/></svg> Meta ads</span><i></i><span><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-spark"/></svg> AI analysis</span><i></i><span><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-layers"/></svg> Ad ideas</span>',
    ],
    [
      "layers",
      "Content",
      "Creative",
      "Content distribution",
      "One article. Five first drafts.",
      "When a blog post goes live, AI picks out the strongest ideas, adapts them for five channels and saves the drafts in Airtable.",
      "Five posts ready for your editor to schedule.",
      '<span><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-site"/></svg> Blog post</span><i></i><span><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-spark"/></svg> AI drafts</span><i></i><span><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-board"/></svg> Airtable</span>',
    ],
    [
      "users",
      "Onboarding",
      "Team",
      "Client onboarding",
      "Your client paid. What’s next?",
      "A first payment arrives in Stripe. The workflow sets up a project folder, assigns the kickoff tasks and drafts a welcome email with the next steps.",
      "A kickoff checklist for your team and a first step for your client.",
      '<span><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-money"/></svg> Stripe</span><i></i><span><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-board"/></svg> New project</span><i></i><span><svg class="icon" aria-hidden="true" viewBox="0 0 24 24"><use href="#i-mail"/></svg> Welcome</span>',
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
    const newPhase = next === 2 ? (f > 0.67 ? 2 : f > 0.36 ? 1 : 0) : 0;
    if (next !== step) {
      step = next;
      manualApproval = false;
      phase = newPhase;
      renderStage();
    } else if (phase !== newPhase) {
      phase = newPhase;
      if (step === 2 && !missing) $(".qstatus").innerHTML = quoteState();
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
