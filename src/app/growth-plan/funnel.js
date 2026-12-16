const $ = (s) => document.querySelector(s);
function waves() {
  const canvas = $("#waves"),
    w = canvas.clientWidth,
    h = canvas.clientHeight,
    r = Math.min(2, devicePixelRatio);
  canvas.width = w * r;
  canvas.height = h * r;
  const c = canvas.getContext("2d");
  c.scale(r, r);
  for (const side of [1, -1]) {
    c.save();
    if (side < 0) {
      c.translate(w, 0);
      c.scale(-1, 1);
    }
    const grad = c.createLinearGradient(0, 0, w * 0.41, 0);
    grad.addColorStop(0, "#78bee2");
    grad.addColorStop(0.5, "#418cc9");
    grad.addColorStop(1, "#78bee200");
    c.strokeStyle = grad;
    for (let i = 0; i < 74; i++) {
      const k = i / 74;
      c.beginPath();
      c.globalAlpha = (0.18 + 0.57 * Math.sin(k * 3.14)) * (w < 700 ? 0.42 : 1);
      const y = h * (side === 1 ? 0.33 : 0.4);
      c.moveTo(-5, y + k * h * 0.44);
      c.bezierCurveTo(
        w * 0.115,
        y - h * 0.37 + k * h * 0.95,
        w * 0.1,
        h * (0.96 - k * 0.21),
        w * 0.45,
        h * (0.78 + k * 0.19),
      );
      c.lineWidth = 0.75;
      c.stroke();
    }
    c.restore();
  }
}
waves();
window.addEventListener("resize", waves);
const panels = [
  "<div><small>157 SELLERS DESCRIBED A PROBLEM</small><h3>What makes selling a business hard?</h3><p>41 people described how complicated it was to manage the sale. One person could raise several problems.</p></div><div>" +
    [
      ["Managing a complicated sale", 41],
      ["What happens after closing", 39],
      ["Unclear steps or poor communication", 31],
      ["Finding a serious buyer", 28],
      ["Deciding what the business is worth", 22],
    ]
      .map(
        ([s, n]) =>
          '<div class="rows"><span>' +
          s +
          "</span><b>" +
          n +
          '</b></div><div class="track"><i style="width:' +
          (n / 41) * 100 +
          '%"></i></div>',
      )
      .join("") +
    "</div>",
  "<div><small>OUR RECOMMENDATION</small><h3>Start with owners who have an offer in hand.</h3><p>They have a decision to make and a reason to get help now.</p></div><div><small>WHERE TO REACH THEM</small><h3>Test a referral from a business broker.</h3><p>The broker knows when an offer arrives. Give them a useful checklist to share with the owner at that moment.</p></div>",
  "<div><small>INVITATION TO TEST</small><h3>Before you sign, know who’s handling what.</h3><p>Bring your offer. Leave with a one-page checklist of decisions, deadlines and questions for each advisor.</p></div><div><small>HOW TO JUDGE IT</small><h3>Does it lead to more qualified meetings?</h3><p>Compare it with a standard consultation invitation. Track who shows up, who becomes a client and what each client cost to win.</p></div>",
];
const tabs = [...document.querySelectorAll(".switch button")];
tabs.forEach(
  (b, i) =>
    (b.onclick = () => {
      tabs.forEach((t) => t.setAttribute("aria-pressed", String(t === b)));
      $("#panel").innerHTML = panels[i];
    }),
);
tabs[0].click();

const modal = $("dialog"),
  content = $("#content"),
  key = "growth-intake-v1";
const esc = (v) =>
  String(v ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const contact = [
  ["contact", "Full name", "name"],
  ["website", "Business website", "", "yourcompany.com"],
  ["email", "Work email", "email"],
];
const questions = [
  [
    "offer",
    "Which product or service should we focus on?",
    "",
    "Kitchen renovations",
  ],
  [
    "market",
    "Which city, region or country should we focus on?",
    "",
    "Austin, Texas",
  ],
  [
    "goal",
    "What would you like to achieve in the next 90 days?",
    "",
    "Book six more projects",
  ],
  [
    "notes",
    "Anything else we should know? · optional",
    "",
    "We can take 2 projects a month",
  ],
];
let step = 0,
  data = {},
  busy = false;
try {
  const draft = JSON.parse(sessionStorage.getItem(key));
  if (draft?.expires > Date.now()) {
    data = draft.data;
    step = draft.step;
  }
} catch {}
function save() {
  try {
    sessionStorage.setItem(
      key,
      JSON.stringify({ data, step, expires: Date.now() + 86400000 }),
    );
  } catch {}
}
function field([name, label, autocomplete, hint]) {
  return (
    "<label>" +
    label +
    '<input name="' +
    name +
    '" maxlength="' +
    (name === "contact" ? 120 : name === "email" ? 254 : 500) +
    '" type="' +
    (name === "email" ? "email" : "text") +
    '" autocomplete="' +
    (autocomplete || "off") +
    '" placeholder="' +
    esc(hint) +
    '" value="' +
    esc(data[name]) +
    '" ' +
    (name === "notes" ? "" : "required") +
    "></label>"
  );
}
function screen() {
  const review = step === 2;
  const title = [
    "Which business should we research?",
    "Three questions for your plan",
    "Does this look right?",
  ][step];
  $("#badge").textContent = ["YOUR DETAILS", "YOUR GOALS", "REVIEW"][step];
  const fields = (step === 1 ? questions : contact).map(field).join("");
  const intro = review
    ? '<div class="review"><button type="button" data-back>Edit</button><b>Your campaign</b>' +
      questions
        .filter(([k]) => data[k])
        .map(
          ([k, label]) =>
            "<p>" + label + "<br><strong>" + esc(data[k]) + "</strong></p>",
        )
        .join("") +
      "</div>"
    : "";
  const note = review
    ? 'We’ll use your answers and public research to prepare your Growth Plan. We’ll email you to arrange payment and your consultation. You won’t be charged today. <a href="/legals/privacy-policy" target="_blank" rel="noopener">Privacy policy</a>'
    : step === 1
      ? "We’ll research your buyers and competitors. Please leave out private customer details."
      : 'Growth Plan + one-hour consultation · $497 once. When you continue, we’ll save your details so we can follow up about your plan. <a href="/legals/privacy-policy" target="_blank" rel="noopener">Privacy policy</a>';
  content.innerHTML =
    '<h2 tabindex="-1">' +
    title +
    "</h2><form>" +
    intro +
    fields +
    '<input type="text" name="company" aria-hidden="true" tabindex="-1" autocomplete="off" hidden><p class="muted">' +
    note +
    '</p><div id="error" role="alert"></div><div class="actions">' +
    (step
      ? '<button type="button" class="secondary" data-back>Back</button>'
      : "") +
    '<button type="submit" class="cta">' +
    ["Continue to questions", "Review my answers", "Send my brief"][step] +
    " →</button></div></form>";
  if (!modal.open) modal.showModal();
  $("dialog h2").focus();
  modal.scrollTop = 0;
}
function move(to) {
  step = to;
  save();
  screen();
}
content.onclick = (e) => {
  if (!busy && e.target.closest("[data-back]")) move(step - 1);
};
content.oninput = (e) => {
  if (!busy) {
    data[e.target.name] = e.target.value;
    save();
  }
};
content.onsubmit = async (e) => {
  e.preventDefault();
  if (busy) return;
  const form = e.target;
  const inputs = Object.fromEntries(new FormData(form));
  for (const [name, value] of Object.entries(inputs)) {
    data[name] = value.trim();
    if (form.elements.namedItem(name).required && !data[name]) {
      $("#error").textContent = "Please complete each required field.";
      return;
    }
  }
  try {
    const url = new URL(
      /^https?:\/\//i.test(data.website)
        ? data.website
        : "https://" + data.website,
    );
    if (
      !/^[a-z0-9.-]+\.[a-z]{2,}$/i.test(url.hostname) ||
      url.username ||
      url.password
    )
      throw Error();
    data.website = url.hostname;
  } catch {
    $("#error").textContent =
      "Enter your business website, for example yourcompany.com.";
    return;
  }
  if (step === 1) return move(2);
  const first = step === 0;
  const payload = first
    ? {
        stage: "start",
        contact: data.contact,
        email: data.email,
        website: data.website,
        company: data.company,
      }
    : data;
  save();
  busy = true;
  form.inert = true;
  $("#quit").disabled = true;
  const submit = form.querySelector("[type=submit]");
  submit.textContent = first ? "Saving…" : "Sending…";
  $("#error").textContent = "";
  try {
    const response = await fetch("/api/growth-plan", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      keepalive: first,
      signal: AbortSignal.timeout(55000),
    });
    if (!response.ok || !(await response.json()).ok) {
      $("#error").textContent =
        response.status === 429
          ? "Please wait a few minutes before retrying."
          : response.status === 400
            ? "Please check your website, email and answers."
            : first
              ? "We couldn’t save your details. Please try again."
              : "We couldn’t confirm delivery. Please try again or email avi@exchangefour.com.";
      return;
    }
    if (first) return move(1);
    try {
      sessionStorage.removeItem(key);
    } catch {}
    location.replace("/growth-plan/thank-you");
  } catch {
    $("#error").textContent =
      "We couldn’t confirm delivery. Please retry or email avi@exchangefour.com.";
  } finally {
    busy = false;
    form.inert = false;
    $("#quit").disabled = false;
    submit.textContent = first ? "Continue to questions →" : "Send my brief →";
  }
};
modal.oncancel = (e) => {
  if (busy) e.preventDefault();
};
$("#quit").onclick = () => modal.close();
document.querySelectorAll("[data-start]").forEach((b) => (b.onclick = screen));
if (location.pathname.endsWith("/thank-you")) {
  document.body.classList.add("booking-page");
  $("#thanks").hidden = false;
  $("nav a").href = "/growth-plan";
  $("#thanks").innerHTML =
    '<div class="booking"><small>✓ &nbsp; GROWTH PLAN REQUEST RECEIVED</small><h1>Thank you.</h1><p>We’ll review your answers and email you to arrange your $497 Growth Plan and one-hour consultation.</p><p>No payment has been taken. You haven’t booked a time yet.</p><p>Questions? <a href="mailto:avi@exchangefour.com">Email Avi</a>.</p><br><a href="/growth-plan" class="cta">Back to the Growth Plan</a></div>';
}
