"use client";
import { useEffect } from "react";

// Only fixed examples and offer data are used to render the demos.
// No CRM records are read or written.
const offersData = [
  [
    "SEO & AI Search Audit",
    "Free",
    "See where Google and AI recommend your competitors instead of you.",
    "See where you rank on Google, which competitors AI recommends and what to fix first.",
    "Preview audit",
    "/seo-audit",
    6,
  ],
  [
    "Website Audit",
    "Free",
    "Find the three changes that could turn more visits into enquiries and sales.",
    "Get a visual review of your site, a rewritten headline and three fixes to try first.",
    "Preview audit",
    "/website-audit",
    15,
  ],
  [
    "90-Day Growth Plan",
    "$497",
    "What should you invest in next, and in what order?",
    "We study your buyers, competitors and margins to map your offers, campaigns and follow-up for the next 90 days.",
    "Explore the plan",
    "",
    1,
  ],
];
const stages = [
  [
    "Your customers",
    "Who should you reach?",
    "Start with the customers you want more of. Exchange Four surveys buyers, reads reviews and compares the alternatives they considered.",
    "The questions",
    "What made you start looking? What nearly stopped you? Why did you choose us?",
    "What you get",
    "A profile of your best buyers, what matters to them and the words they use.",
  ],
  [
    "Your positioning",
    "Why should they choose you?",
    "Compare what customers value with what your competitors promise. Pick the difference you can prove, then make it clear everywhere buyers meet you.",
    "Your offer",
    "What you sell, who it helps, what it costs and why it’s worth choosing.",
    "Your voice",
    "A messaging guide for your website, videos, sales team and AI agents.",
  ],
  [
    "Reach & engage",
    "How will they find you?",
    "The questions buyers asked in your research become videos, search pages and ads. Your team runs the campaigns and tests which messages start conversations.",
    "Attract",
    "Reach buyers through Google, AI search, Meta, TikTok and relevant content.",
    "Engage",
    "Connect each campaign to a page, email sequence or conversation that answers the next question.",
  ],
  [
    "Sales & follow-up",
    "What helps them say yes?",
    "AI agents use your product knowledge and pricing to answer calls and messages. A custom workflow handles the next step in the tools you already use.",
    "Before the sale",
    "Recommend the right product, prepare a quote, book a visit or send a checkout link.",
    "After the sale",
    "Stop sales reminders, start onboarding and time the next check-in around what they bought.",
  ],
  [
    "Leads, sales & revenue",
    "Which work pays off?",
    "Connect your CRM and payment data to your campaigns. See where customers came from, what they bought and whether they came back.",
    "Leads → Sales",
    "Compare qualified enquiries with closed deals. Find the step where people drop out.",
    "Sales → Revenue",
    "Compare first purchases and repeat revenue with campaign spend. Use the results to decide what to scale or change.",
  ],
];
const examples = [
  [
    "Local services",
    "A first visit",
    "A new customer finds your business on Google Maps.",
    "Can you come to my office after work?",
    "Yes, your area is covered. Is Thursday at 6 good for you?",
    "Yes, please reserve it.",
    "Visit confirmed",
    "Thu · 6:00 PM",
    "The appointment goes on your calendar. Your team gets the visit details and the customer gets a reminder.",
    "Compare completed visits and repeat bookings by source.",
  ],
  [
    "Ecommerce",
    "A product recommendation",
    "A shopper replies to your product video.",
    "Which gift set can arrive by Friday?",
    "The blue set can arrive Thursday. Want the checkout link?",
    "Yes, please send it.",
    "Checkout sent",
    "Gift set · Blue",
    "The agent shares the checkout link. When the buyer pays, reminders stop and fulfillment starts.",
    "Compare paid orders with product conversations.",
  ],
  [
    "B2B services",
    "Qualified leads for your sales team",
    "Your team wants companies moving multiple offices this quarter. A buyer replies to your campaign.",
    "Can you quote an office move next month?",
    "How many offices are moving, and where are they?",
    "Three. Boston, Salem and Cambridge.",
    "Lead qualified",
    "Three offices · Next month",
    "The buyer fits your criteria. Your AI agent sends the details to a rep, opens a deal and schedules a follow-up.",
    "Compare qualified leads, proposals and signed contracts by campaign.",
  ],
  [
    "SaaS",
    "A trial user gets started",
    "A trial account has no connected data after two days.",
    "Can I bring my contacts over from a spreadsheet?",
    "Yes. Want the import template and a walkthrough for your first upload?",
    "Yes, send them over.",
    "Import guide sent",
    "Trial · Day 2",
    "Once the first import succeeds, the setup reminders stop. The user gets a guide to inviting teammates.",
    "Track first imports and the share of trial users who upgrade.",
  ],
];

function initialize(root) {
  const controller = new AbortController();
  const { signal } = controller;
  const observers = [];
  const observeChanges = (cb) => {
    const observer = new MutationObserver(cb);
    observers.push(observer);
    return observer;
  };
  const observeSize = (cb) => {
    const observer = new ResizeObserver(cb);
    observers.push(observer);
    return observer;
  };
  const $ = (s) => root.querySelector(s),
    all = (s) => [...root.querySelectorAll(s)],
    dialog = $("dialog");
  let industry = 0,
    step = 0;
  function go(id) {
    $(".mast").classList.remove("show");
    $("#menu").setAttribute("aria-expanded", false);
    const t = document.getElementById(id);
    if (!t) return;
    if (window.__lenis) window.__lenis.resize?.();
    if (window.__lenis)
      window.__lenis.scrollTo(t, { immediate: true, force: true, offset: -70 });
    else t.scrollIntoView();
  }
  all("[data-go]").forEach((b) => (b.onclick = () => go(b.dataset.go)));
  $("#menu").onclick = () =>
    $("#menu").setAttribute(
      "aria-expanded",
      $(".mast").classList.toggle("show"),
    );
  function draw() {
    const s = examples[industry];
    all("[data-field]").forEach((n) => (n.textContent = s[n.dataset.field]));
    all("[data-ind]").forEach((b) =>
      b.setAttribute("aria-pressed", +b.dataset.ind === industry),
    );
    $("#stepname").textContent = [
      "First contact",
      "AI reply",
      "Customer response",
      "Next action",
    ][step];
    $("#progress").textContent = "0" + (step + 1) + " / 04";
    $("#sampleBody").innerHTML =
      step < 3
        ? s
            .slice(3, step + 4)
            .map(
              (t, i) =>
                '<div class="bubble ' +
                (i === 1 ? "reply" : "") +
                '">' +
                t +
                "</div>",
            )
            .join("")
        : "<h3>" + s[6] + "</h3><b>" + s[7] + "</b><p>" + s[8] + "</p>";
    $("#prev").disabled = !step;
    $("#next").textContent = step === 3 ? "Replay ↻" : "Next step →";
  }
  all("[data-ind]").forEach(
    (b) =>
      (b.onclick = () => {
        industry = +b.dataset.ind;
        step = 0;
        draw();
      }),
  );
  $("#next").onclick = () => {
    step = (step + 1) % 4;
    draw();
  };
  $("#prev").onclick = () => {
    if (step) step--;
    draw();
  };
  draw();
  const info = [
    [
      "Your workspace",
      "A customer calls. Your team opens one record with the conversation, appointment and next action.",
      "Sales inbox · Review messages and assign an owner.",
      "Calendar · Confirm bookings and schedule reminders.",
      "Pipeline · Track open estimates and paid work.",
    ],
    [
      "A custom build",
      "We start with a screen share of the process your team does today.",
      "Map · Document the tools, permissions and exceptions.",
      "Build · Connect the systems and test with sample records.",
      "Handover · Train your team or have us maintain it.",
    ],
    [
      "A managed campaign",
      "We study your customers and competitors, then agree on what counts as a sale.",
      "Create · Write the offer, edit the video and build the page.",
      "Launch · Test ads and connect responses to the CRM.",
      "Review · Trace sales back to spend and decide what to change.",
    ],
  ];
  all("[data-info]").forEach(
    (b) =>
      (b.onclick = () => {
        const [h, p, ...s] = info[b.dataset.info];
        $("#detail").innerHTML =
          '<h3 id="modal-title">' +
          h +
          "</h3><p>" +
          p +
          "</p>" +
          s.map((x) => "<article>" + x + "</article>").join("") +
          '<a class="primary action" target="_blank" rel="noopener" href="/contact">Discuss this option ↗</a>';
        dialog.showModal();
        dialog.scrollTop = 0;
      }),
  );

  let stage = 0;
  function paint(i) {
    stage = i;
    let [name, h, p, a, b, c, d] = stages[i];
    all("[data-stage]").forEach((x, j) => {
      x.classList.toggle("selected", i === j);
      x.classList.toggle("done", j < i);
      x.setAttribute("aria-pressed", i === j);
    });
    $("#scene").innerHTML =
      "<small>" +
      ["Research", "Strategy", "Attract", "Engage + convert", "Results"][i] +
      " &nbsp; 0" +
      (i + 1) +
      " / 05 &nbsp; · &nbsp; " +
      name +
      "</small><h3>" +
      h +
      "</h3><p>" +
      p +
      '</p><div class="evidence app"><b>' +
      a +
      "</b><div>" +
      b +
      "</div><b>" +
      c +
      "</b><div>" +
      d +
      "</div></div>";
    $("#backstage").disabled = !i;
    $("#forward").textContent = [
      "Shape your offer →",
      "Reach buyers →",
      "See how they buy →",
      "Measure results →",
      "Start again ↻",
    ][i];
  }
  all("[data-stage]").forEach(
    (b) => (b.onclick = () => paint(+b.dataset.stage)),
  );

  $("#backstage").onclick = () => paint(Math.max(stage - 1, 0));
  $("#forward").onclick = () => paint((stage + 1) % 5);
  paint(0);
  function previewOffer(k) {
    const icon =
      k === 2
        ? '<svg class="motif" viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"><path d="M4 13 20 5 36 13 20 21Z M4 20 20 28 36 20M4 27 20 35 36 27"/></svg>'
        : all(".entry .motif")[k].outerHTML;
    const cards = [
      '<div class="query">“Evening cleaners near me”</div><div class="finding"><span>Google Maps</span><strong>Listed</strong></div><div class="finding"><span>AI recommendations</span><strong>Missing</strong></div><div class="fix">Add evening hours to the service page.</div>',
      '<span class="before">Quality cleaning you can trust.</span><span class="rewrite">Come home to a clean house, even after 6 pm.</span><span class="mini-action">See evening openings →</span>',
      [
        "Test evening appointments",
        "Launch local search ads",
        "Shift spend to paid jobs",
      ]
        .map(
          (t, i) =>
            '<div class="milestone"><b>Day ' +
            (i * 30 + 1) +
            "</b><i></i>" +
            t +
            "</div>",
        )
        .join(""),
    ];
    return (
      '<div class="illustration case' +
      k +
      '"><div class="report"><small>' +
      [
        "Example search report",
        "Example homepage rewrite",
        "Example priorities",
      ][k] +
      "</small>" +
      cards[k] +
      '</div><span class="floatmark" aria-hidden="true">' +
      icon +
      '</span><span class="floatcheck" aria-hidden="true">✓</span></div>'
    );
  }
  all("[data-entry]").forEach(
    (el) =>
      (el.onclick = () => {
        const k = Number(el.dataset.entry);
        const [name, price, , , , url] = offersData[k];
        const details = [
          [
            "See where you rank on Google and Maps.",
            "Compare the businesses AI recommends.",
            "Get a list of fixes in priority order by email.",
          ],
          [
            "See your site through a visitor’s eyes on desktop and mobile.",
            "Get a new headline and call to action.",
            "Try three changes that make it easier to enquire or buy.",
          ],
          [
            "Identify your best buyers from research and competitor reviews.",
            "Set spending limits based on your sales and margins.",
            "Get an interactive 90-day plan for offers, ads, email and texts.",
          ],
        ];
        const intro = [
          "Find out who shows up when someone looks for a business like yours.",
          "Find out what’s getting in the way of your next enquiry or sale.",
          "Decide where to invest your next marketing dollar and what to do first.",
        ][k];
        const action = [
          "Start free SEO audit",
          "Start free website audit",
          "Request a Growth Plan call",
        ][k];
        const contact = "/contact";
        $("#detail").innerHTML =
          '<div class="offer-sheet"><small>' +
          price +
          '</small><h3 id="modal-title">' +
          name +
          "</h3><p>" +
          intro +
          "</p>" +
          previewOffer(k) +
          "<ul>" +
          details[k].map((t) => "<li>" + t + "</li>").join("") +
          '</ul><a class="action primary" target="_blank" rel="noopener" href="' +
          (url || contact) +
          '">' +
          action +
          " ↗</a>" +
          (url
            ? '<span class="reassure">No call required. <a href="' +
              contact +
              '" target="_blank" rel="noopener">Request a call to review your results ↗</a></span>'
            : '<span class="reassure">Start with a conversation about your business. No payment here.</span>') +
          "</div>";
        dialog.showModal();
        dialog.scrollTop = 0;
      }),
  );
  dialog.onclick = (e) => {
    if (e.target !== dialog) return;
    const b = dialog.getBoundingClientRect();
    if (
      e.clientX < b.left ||
      e.clientX > b.right ||
      e.clientY < b.top ||
      e.clientY > b.bottom
    )
      dialog.close();
  };
  const feedbackExamples = [
    [
      "“Great work once we got started. It took three calls to get a quote.”",
      "I’m sorry you had to chase us for a quote. Thank you for sticking with us and for pointing this out.",
      "A missed call triggers a text. Your CRM assigns the quote to a rep and alerts a manager if it’s overdue.",
    ],
    [
      "“The service was good. I wish I’d known about the setup fee before checkout.”",
      "We should have made the setup fee clear earlier. Thanks for letting us know where you first saw it.",
      "Add the fee to the pricing page. Update your AI agent and quote template to show the total before checkout.",
    ],
    [
      "“Love the product. The delivery date changed and nobody told me.”",
      "I’m sorry we left you waiting without an update. Thank you for telling us what happened.",
      "Connect the order system to delivery tracking. When a date changes, send the customer the revised estimate and a support link.",
    ],
  ];
  function reviewExample(i) {
    all("[data-review]").forEach((el, j) =>
      el.setAttribute("aria-pressed", i === j),
    );
    let [q, r, f] = feedbackExamples[i];
    $("#feedback").innerHTML =
      "<blockquote>" +
      q +
      "</blockquote><b>AI reply draft · For approval</b><p>" +
      r +
      "</p><b>Recommended fix</b><p>" +
      f +
      "</p>";
  }
  all("[data-review]").forEach(
    (el, i) => (el.onclick = () => reviewExample(i)),
  );
  reviewExample(0);
  const toggleAll = $("#expand");
  function syncList() {
    let expanded = all(".bucket details").every((el) => el.open);
    toggleAll.setAttribute("aria-expanded", expanded);
    toggleAll.textContent = expanded
      ? "Collapse services −"
      : "Show all services +";
  }
  all(".bucket details").forEach((el) => (el.ontoggle = syncList));
  toggleAll.onclick = () => {
    const open = toggleAll.getAttribute("aria-expanded") !== "true";
    all(".bucket details").forEach((el) => (el.open = open));
    syncList();
    go("catalogue");
  };
  const paths = [
    {
      signal: "“I never know which coffee to buy as a gift.”",
      source: "Instagram video",
      ad: "Buying for a coffee lover? Find their perfect roast in two questions.",
      cta: "Find a gift",
      angle: "Make gift shopping easier.",
      work: "AI groups survey answers by what keeps shoppers from buying. Your creative team turns gift confusion into a short video that opens an Instagram chat.",
      ask: "Who’s the gift for? What do they usually drink?",
      choices: [
        [
          "Latte fan",
          "They love lattes.",
          "The Espresso Duo cuts through milk, with a chocolate finish. Want it gift-wrapped?",
          "Espresso Duo",
          "$42",
          "Espresso Duo · Gift wrap",
        ],
        [
          "Black coffee fan",
          "They drink it black.",
          "The Filter Collection has three lighter roasts to try side by side. Want it gift-wrapped?",
          "Filter Collection",
          "$36",
          "Filter Collection · Gift wrap",
        ],
      ],
      engage: "Help a shopper choose.",
      context:
        "Your AI sales agent uses the product catalog to match a gift to the recipient. The answer goes into the customer record and determines which checkout link they get.",
      close: "Turn the chat into an order.",
      confirm: "Simulate payment",
      result: "Payment received",
      after:
        "The order goes to fulfillment. Cart reminders stop and a gift delivery update is scheduled.",
      measure: "Order revenue is attributed to the Instagram gift video.",
      stack: [
        "Surveys · Video editing · Meta Ads",
        "Instagram DMs · AI sales · CRM",
        "Checkout · Email · Attribution",
      ],
    },
    {
      signal: "“My workday ends after most cleaners close.”",
      source: "Google Search ad",
      ad: "Evening home cleaning. See openings after 6 pm in your neighborhood.",
      cta: "Check availability",
      angle: "Reach people who work late.",
      work: "AI picks out a recurring concern in customer reviews. Your team checks crew availability and runs a local search ad for evening appointments.",
      ask: "How many bedrooms should the crew plan for?",
      choices: [
        [
          "One bedroom",
          "One bedroom, please.",
          "A two-hour clean fits Tuesday at 6 pm. Shall I reserve it?",
          "Tuesday · 6 pm",
          "2 hours",
          "One bedroom · Tuesday at 6 pm",
        ],
        [
          "Three bedrooms",
          "Three bedrooms.",
          "For three bedrooms, I can send a larger crew Thursday at 6:30 pm. Does that work?",
          "Thursday · 6:30 pm",
          "Large crew",
          "Three bedrooms · Thursday at 6:30 pm",
        ],
      ],
      engage: "Match the job to the right crew.",
      context:
        "Your AI receptionist checks the service area, job size and live calendar before offering a slot. The office gets the details without another call.",
      close: "Put the visit on the calendar.",
      confirm: "Confirm visit",
      result: "Visit booked",
      after:
        "The crew gets the job details. The customer gets a confirmation and a reminder with a rescheduling link.",
      measure:
        "The booking stays linked to Google Ads. The invoice adds revenue when paid.",
      stack: [
        "Review analysis · Local SEO · Google Ads",
        "AI receptionist · Web chat · Calendar",
        "Scheduling · SMS · CRM",
      ],
    },
    {
      signal: "“We need a quote before our budget meeting.”",
      source: "LinkedIn campaign",
      ad: "Moving offices this quarter? See what each location will cost before your budget meeting.",
      cta: "Request a quote",
      angle: "Bring in qualified leads.",
      work: "Your sales team wants multi-office moves. AI spots a recurring deadline in buyer interviews. Your team builds a LinkedIn campaign around it.",
      ask: "How many offices are you moving this quarter?",
      choices: [
        [
          "Three offices",
          "Boston, Salem and Cambridge.",
          "That fits our multi-site service. Shall I have a specialist price each location?",
          "Multi-site lead",
          "Three offices",
          "Boston, Salem and Cambridge · Quote request",
        ],
        [
          "One office",
          "Just our Boston office.",
          "Our crews handle multi-office moves. Would you like our free checklist for moving a single office?",
          "Single office",
          "One office",
          "Boston · Single-office checklist",
        ],
      ],
      engage: "Qualify leads before the call.",
      context:
        "You set the criteria. Here, the AI checks how many offices are moving this quarter. Try both answers to see who gets passed to sales.",
      close: "Give your rep a qualified lead.",
      confirm: "Assign to sales",
      result: "Lead qualified",
      after:
        "The CRM creates a deal and sends the locations, deadline and conversation to a sales rep. The rep gets a reminder to follow up on the quote.",
      measure:
        "Count this as a qualified lead from LinkedIn. Track proposals, signed contracts and revenue separately.",
      stack: [
        "Buyer interviews · Copywriting · LinkedIn Ads",
        "AI qualification · Sales routing · CRM",
        "Lead scoring · Deal creation · Follow-up",
      ],
    },
  ];
  paths.push({
    signal: "“I want to try it with my own data first.”",
    source: "Product demo",
    ad: "See your first dashboard with your own data. Start a free trial.",
    cta: "Start trial",
    angle: "Show buyers their first win.",
    work: "AI finds a common hesitation in demo notes. Your team records a walkthrough that shows how quickly a buyer can import real data.",
    ask: "Where do you keep your contacts today?",
    choices: [
      [
        "Spreadsheet",
        "I have a spreadsheet.",
        "Upload your CSV and I’ll suggest how to match each column. Ready to preview?",
        "CSV",
        "CSV import",
        "Import preview · Spreadsheet",
      ],
      [
        "CRM",
        "In our CRM.",
        "Connect your CRM and choose the fields to sync. Ready to preview?",
        "Sync",
        "CRM sync",
        "Sync preview · CRM",
      ],
    ],
    engage: "Guide the first import.",
    context:
      "An in-app AI assistant suggests the right setup steps. The onboarding workflow adapts to the data source the trial user chooses.",
    close: "Help trial users see the value.",
    confirm: "Confirm import",
    result: "Dashboard activated",
    after:
      "The first dashboard opens. Setup reminders stop and a tailored email invites the user to try team features.",
    measure:
      "Track activation and paid upgrades separately, back to the demo that started the trial.",
    stack: [
      "Call analysis · Video · Landing page",
      "AI chat · Integrations · Onboarding",
      "Product analytics · CRM · Email",
    ],
  });
  let market = 0,
    phase = 0,
    choice = 0,
    finished = false;
  function selectedPath() {
    const x = paths[market];
    if (market !== 2 || choice !== 1) return x;
    return {
      ...x,
      close: "Keep your sales queue focused.",
      confirm: "Send checklist",
      result: "Guide shared",
      after:
        "The buyer gets the requested checklist. The CRM records a single-office enquiry without creating a deal for your rep.",
      measure:
        "This enquiry stays out of your qualified lead count. Compare the cost per qualified lead across campaigns.",
    };
  }
  function showPath() {
    const x = selectedPath(),
      c = x.choices[choice];
    all("[data-market]").forEach((b, i) =>
      b.setAttribute("aria-pressed", i === market),
    );
    all("[data-track]").forEach((b, i) => {
      b.setAttribute("aria-pressed", i === phase);
      b.classList.toggle("passed", i < phase);
    });
    $("#job").textContent = [
      "01 / Research & campaigns",
      "02 / AI sales conversation",
      "03 / Custom workflow",
    ][phase];
    $("#promise").textContent = [x.angle, x.engage, x.close][phase];
    $("#method").textContent = [
      x.work,
      x.context,
      finished ? x.measure : x.after,
    ][phase];
    $("#tools").textContent = x.stack[phase];
    const button = (t) =>
      '<button class="action primary" id="advance">' + t + " →</button>";
    $("#artifact").innerHTML =
      phase === 0
        ? '<b>Customer research</b><p class="quote">' +
          x.signal +
          '</p><div class="adblock"><b>' +
          x.source +
          "</b><p>" +
          x.ad +
          "</p>" +
          button(x.cta) +
          "</div>"
        : phase === 1
          ? "<b>AI agent · " +
            x.source +
            "</b><p>" +
            x.ask +
            '</p><div class="replies">' +
            x.choices
              .map(
                (a, i) =>
                  '<button data-reply="' +
                  i +
                  '" aria-pressed="' +
                  (i === choice) +
                  '">' +
                  a[0] +
                  "</button>",
              )
              .join("") +
            '</div><div class="bubble reply">' +
            c[1] +
            '</div><div class="bubble">' +
            c[2] +
            "</div>" +
            button(
              [
                "Add gift wrap",
                "Reserve this time",
                choice === 0 ? "Request pricing" : "Yes, send it",
                "Preview import",
              ][market],
            )
          : "<b>" +
            (finished
              ? '<span class="landed" aria-hidden="true">✓</span> ' + x.result
              : [
                  "Checkout ready",
                  "Visit ready to confirm",
                  choice === 0 ? "Sales handoff ready" : "Checklist ready",
                  "Data preview",
                ][market]) +
            '</b><div class="order">' +
            c[5] +
            '</div><div class="ledger">Source <strong>' +
            x.source +
            '</strong></div><div class="ledger">' +
            ["Order total", "Crew request", "Scope", "Method"][market] +
            "<strong>" +
            c[4] +
            "</strong></div>" +
            (finished ? "<p>" + x.after + "</p>" : "") +
            button(finished ? "Replay example" : x.confirm);
    all("[data-reply]").forEach(
      (b, i) =>
        (b.onclick = () => {
          choice = i;
          finished = false;
          showPath();
          all("[data-reply]")[i].focus({ preventScroll: true });
        }),
    );
    $("#advance").onclick = () => {
      if (phase < 2) phase++;
      else if (!finished) finished = true;
      else {
        phase = choice = 0;
        finished = false;
      }
      showPath();
      $("#advance").focus({ preventScroll: true });
      if ($("#artifact").getBoundingClientRect().top < 80) go("artifact");
    };
  }
  all("[data-market]").forEach(
    (b, i) =>
      (b.onclick = () => {
        market = i;
        phase = choice = 0;
        finished = false;
        showPath();
      }),
  );
  all("[data-track]").forEach(
    (b, i) =>
      (b.onclick = () => {
        phase = i;
        showPath();
      }),
  );
  showPath();
  const inputs = all(".task input"),
    rate = $("#rate"),
    fmt = (n) =>
      Number(n.toFixed(3)).toLocaleString("en-US", {
        maximumFractionDigits: 3,
      });
  function hoursReadout(n) {
    const output = $("#hours"),
      text = fmt(n),
      before = output.textContent.split(" ")[0];
    if (
      !before ||
      matchMedia("(prefers-reduced-motion: reduce)").matches ||
      before === text
    ) {
      output.textContent = text + " hours";
      return;
    }
    const digits = [...text].map((c, i) => {
      const box = document.createElement("span");
      const old = before.at(i - text.length) || " ";
      if (old !== c && /[0-9]/.test(c)) {
        box.className = "digit";
        box.setAttribute("data-previous", old);
        box.style.setProperty("--index", Math.min(5, i));
      }
      const up = document.createElement("span");
      up.textContent = c;
      box.append(up);
      return box;
    });
    output.replaceChildren(...digits, " hours");
  }
  function updateHours() {
    let total = 0,
      r = Number(rate.value) / 100;
    inputs.forEach((el) => {
      let v = Math.max(0, Number(el.value) || 0);
      total += v;
      el.nextElementSibling.textContent = fmt(v * r) + "h";
    });
    $("#pct").textContent = rate.value + "%";
    hoursReadout(total * r);
    $("#total").textContent = fmt(total) + "h before";
    $("#left").textContent = fmt(total * (1 - r)) + "h remaining";
    $(".timebar div").style.width = rate.value + "%";
    all("[data-hours]").forEach((b) =>
      b.setAttribute(
        "aria-pressed",
        inputs.every(
          (x) =>
            Number(x.value) ===
            Number(((x.dataset.base * b.dataset.hours) / 100).toFixed(1)),
        ),
      ),
    );
  }
  function preset(n) {
    inputs.forEach(
      (x) => (x.value = Number(((x.dataset.base * n) / 100).toFixed(1))),
    );
    updateHours();
  }
  all("[data-hours]").forEach(
    (b) => (b.onclick = () => preset(+b.dataset.hours)),
  );
  $("#clear").onclick = () => preset(0);
  $("#reset").onclick = () => {
    rate.value = 50;
    preset(100);
  };
  inputs.concat(rate).forEach(
    (el) =>
      (el.oninput = () => {
        if (+el.value < 0) el.value = 0;
        updateHours();
      }),
  );
  updateHours();
  function filterWins(i) {
    all("[data-filter]").forEach((b, k) =>
      b.setAttribute("aria-pressed", i === k),
    );
    all("[data-win]").forEach((a) => (a.hidden = !!i && +a.dataset.win !== i));
    window.__lenis?.resize?.();
  }
  all("[data-filter]").forEach((b, i) => (b.onclick = () => filterWins(i)));
  filterWins(0);

  (() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    function enter(el, delay = 0) {
      if (!reduce.matches)
        el.animate(
          [
            { transform: "translateY(8px)", opacity: 0.4 },
            { transform: "translateY(0)", opacity: 1 },
          ],
          { duration: 285, delay, easing: "cubic-bezier(.22,.68,.2,1)" },
        );
    }
    function updateTrace() {
      const x = selectedPath(),
        c = x.choices[choice];
      const route = [
        ["Research", "Buyer concern identified"],
        ["Campaign", x.source],
        ["AI agent", phase === 0 ? "Waiting for a reply" : c[0]],
        [
          "CRM",
          phase < 2 ? "Waiting for a decision" : finished ? x.result : c[3],
        ],
      ];
      const count = phase + 1;
      $("#trace").innerHTML = route
        .map(
          ([n, d], i) =>
            '<div class="' +
            (i <= count ? "wired" : "pending") +
            '"><i></i><span>' +
            n +
            "</span><strong>" +
            d +
            "</strong></div>",
        )
        .join("");
      enter($("#trace").children[count]);
      for (const [i, el] of [...$("#artifact").children].entries())
        if (el.id !== "advance") enter(el, i * 34);
    }
    observeChanges(updateTrace).observe($("#artifact"), { childList: true });
    updateTrace();
    function chart() {
      const r = +rate.value;
      const total = inputs.reduce((a, x) => a + Number(x.value), 0);
      $("#arc").setAttribute("stroke-dasharray", r + " 100");
      $("#dialtext").textContent = r + "%";
      $("#days").textContent = fmt((total * r) / 800) + " eight-hour workdays";
      for (const el of inputs)
        el.closest(".task").style.setProperty(
          "--share",
          (total ? (Number(el.value) / total) * 100 : 0) + "%",
        );
    }
    observeChanges(chart).observe($("#hours"), { childList: true });
    chart();
    for (const id of ["#feedback", "#sampleBody", "#scene"])
      observeChanges(() => enter($(id))).observe($(id), { childList: true });
    const filters = all("[data-filter]");
    function feature() {
      const cards = all(".proof a");
      const active = cards.filter((a) => !a.hidden);
      cards.forEach((a) => a.classList.toggle("feature", a === active[0]));
      active.forEach((a, i) => enter(a, Math.min(i, 3) * 45));
    }
    filters.forEach((b) => b.addEventListener("click", feature, { signal }));
    feature();
  })();

  (() => {
    const reduce = matchMedia("(prefers-reduced-motion: reduce)"),
      more = root.querySelector("#more"),
      ring = root.querySelector(".rotator_section"),
      sections = [...more.children];
    const movers = [
      ...more.querySelectorAll(
        ".block>h2,.block>.tag,.theatre,.walk .blueprint,.walk .scene,#reviews>div,.sample,.mode article,.savings,.proof a,.home-closing>h2",
      ),
    ].map((el) => {
      el.classList.add("moving");
      return {
        el,
        dir: el.matches(".blueprint,#reviews>div:first-child,.savings")
          ? -1
          : el.matches(".scene,.reviewdesk,.tasklist")
            ? 1
            : 0,
        heading: el.matches("h2,.tag"),
        dy: 0,
      };
    });
    const clamp = (x) => Math.min(1, Math.max(0, x)),
      ease = (x) => x * x * (3 - 2 * x);
    let raf = 0,
      active = false;
    function tick() {
      raf = 0;
      const h = innerHeight,
        w = innerWidth,
        top = more.getBoundingClientRect().top;
      if (reduce.matches || top > h) {
        if (active) {
          document.body.classList.remove("continue");
          active = false;
        }
        if (reduce.matches)
          for (const v of movers) {
            v.el.style.cssText = "";
            v.dy = 0;
          }
        return;
      }
      const show = top <= 78;
      if (show !== active) {
        document.body.classList.toggle("continue", show);
        active = show;
      }
      const bounds = sections.map((el) => el.getBoundingClientRect());
      const positions = movers.map((v) => {
        let box = v.el.getBoundingClientRect();
        return box.height
          ? box.top - v.dy - (box.height * (1 / (v.zoom || 1) - 1)) / 2
          : 0;
      });
      if (show) {
        let i = bounds.findIndex((b) => b.bottom > h * 0.47);
        if (i < 0) i = bounds.length - 1;
        const fraction = clamp((h * 0.47 - bounds[i].top) / bounds[i].height),
          progress = i + fraction;
        const sweep = Math.cos(progress * Math.PI),
          radius = Math.min(w * 0.53, h * 0.83),
          d = radius * 2;
        const x = w * (0.12 + 0.105 * sweep),
          y = h * (0.43 + 0.28 * Math.sin(progress * Math.PI));
        const orbit = (cx, cy, angle) =>
          "translate3d(" +
          (cx - radius) +
          "px," +
          (cy - radius) +
          "px,0) rotate(" +
          angle +
          "deg)";
        ring.style.setProperty("--diam", d + "px");
        ring.style.setProperty(
          "--orbitAlpha",
          0.45 + 0.55 * ease(clamp(-top / (h * 0.3))),
        );
        ring.style.setProperty("--orbitA", orbit(x, y, progress * 109));
        ring.style.setProperty(
          "--orbitB",
          orbit(w - x, h - y, 180 - progress * 101),
        );
      }
      movers.forEach((v, k) => {
        const dist = positions[k] / h,
          amount = 1 - ease(clamp((1.04 - dist) / 0.31));
        const dy = amount * (v.heading ? 28 : 42),
          zoom = 1 - amount * (v.heading ? 0.15 : 0.045);
        if (v.dy === dy && v.zoom === zoom) return;
        v.dy = dy;
        v.zoom = zoom;
        const style = v.el.style;
        style.setProperty("--dy", dy + "px");
        style.setProperty(
          "--dx",
          v.dir * amount * Math.min(w * 0.06, 82) + "px",
        );
        style.setProperty("--zoom", zoom);
        style.setProperty("--reveal", 1 - amount * 0.88);
      });
      more.style.setProperty(
        "--end",
        0.48 +
          0.64 *
            ease(
              clamp(
                (h - bounds.at(-1).top) / Math.min(h, bounds.at(-1).height),
              ),
            ),
      );
    }
    function schedule() {
      if (!raf) raf = requestAnimationFrame(tick);
    }
    window.addEventListener("scroll", schedule, { passive: true, signal });
    window.addEventListener("resize", schedule, { signal });
    reduce.addEventListener("change", schedule, { signal });
    const observer = observeSize(schedule);
    sections.forEach((el) => observer.observe(el));
    signal.addEventListener("abort", () => {
      cancelAnimationFrame(raf);
      document.body.classList.remove("continue");
    });
    schedule();
  })();

  (() => {
    // The highlight follows the selection even when controls wrap or the font changes.
    for (const group of all(".markets,.filters,.presets")) {
      const sync = () => {
        const current = group.querySelector("button[aria-pressed=true]");
        group.classList.toggle("hasSelection", !!current);
        if (!current) return;
        for (const [axis, value] of Object.entries({
          left: current.offsetLeft,
          top: current.offsetTop,
          w: current.offsetWidth,
          h: current.offsetHeight,
        }))
          group.style.setProperty("--" + axis, value + "px");
      };
      group.classList.add("sliding");
      const size = observeSize(sync);
      size.observe(group);
      for (const b of group.querySelectorAll("button")) size.observe(b);
      observeChanges(sync).observe(group, {
        subtree: true,
        attributes: true,
        attributeFilter: ["aria-pressed"],
      });
      sync();
    }
  })();

  return () => {
    controller.abort();
    for (const observer of observers) observer.disconnect();
    for (const el of root.querySelectorAll("button, input, details, dialog")) {
      el.onclick = null;
      el.oninput = null;
      el.ontoggle = null;
    }
  };
}

export default function HomeInteractions() {
  useEffect(() => {
    const root = document.getElementById("exchange-home");
    if (root) return initialize(root);
  }, []);
  return null;
}
