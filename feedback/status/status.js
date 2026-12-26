// Privacy-first report status lookup by 8-character reference ID.
// Stores nothing in the browser and reads only sanitized public fields.
const API_BASE = "https://cedar-feedback.cedar-feedback.workers.dev/v1/feedback/";
const REF_PATTERN = /^[0-9a-f]{8}$/i;

const BUG_STEPS = [
  { id: "submitted", label: "Under review" },
  { id: "confirmed", label: "Confirmed" },
  { id: "in-progress", label: "In progress" },
  { id: "in-build", label: "In a build" },
  { id: "released", label: "Shipped" },
];

const FEATURE_STEPS = [
  { id: "considering", label: "Considering" },
  { id: "planned", label: "Planned" },
  { id: "in-progress", label: "In progress" },
  { id: "in-build", label: "In a build" },
  { id: "released", label: "Shipped" },
];

const PLATFORM_LABELS = {
  iphone: "iPhone",
  ipad: "iPad",
  "apple-tv": "Apple TV",
  mac: "Mac",
  "android-tv": "Android TV",
  "cedar-server": "Cedar Server",
  radio: "Cedar Radio",
  website: "Website",
  other: "Other",
};

const stepIndex = (kind, status) => {
  if (kind === "feature") {
    if (status === "considering") return 0;
    if (status === "planned") return 1;
    if (status === "in-progress") return 2;
    if (status === "in-build" || status === "verified") return 3;
    if (status === "released") return 4;
    return -1;
  }
  if (status === "submitted" || status === "new") return 0;
  if (status === "confirmed") return 1;
  if (status === "in-progress" || status === "fixed") return 2;
  if (status === "in-build" || status === "verified") return 3;
  if (status === "released") return 4;
  return -1;
};

const form = document.querySelector("[data-status-form]");
const input = form.elements.ref;
const message = document.querySelector("[data-status-message]");
const card = document.querySelector("[data-status-card]");
const titleEl = card.querySelector("[data-report-title]");
const badgeEl = card.querySelector("[data-report-badge]");
const summaryEl = card.querySelector("[data-report-summary]");
const stepsEl = card.querySelector("[data-report-steps]");
const metaEl = card.querySelector("[data-report-meta]");
const linksEl = card.querySelector("[data-report-links]");

const renderReport = (report) => {
  titleEl.textContent = report.title;
  badgeEl.textContent = report.releasedIn && report.status === "released"
    ? `Shipped in ${report.releasedIn}`
    : report.statusLabel;
  badgeEl.dataset.state = report.status;
  summaryEl.textContent = report.statusMessage;

  stepsEl.textContent = "";
  const steps = report.kind === "feature" ? FEATURE_STEPS : BUG_STEPS;
  const current = stepIndex(report.kind, report.status);
  steps.forEach((step, idx) => {
    const li = document.createElement("li");
    li.textContent = step.label;
    if (current >= 0) {
      if (idx < current) li.dataset.step = "done";
      else if (idx === current) li.dataset.step = "current";
    }
    stepsEl.append(li);
  });

  metaEl.textContent = "";
  const bits = [
    `Ref ${report.reference}`,
    report.kind === "feature" ? "Feature request" : "Bug report",
    PLATFORM_LABELS[report.platform] ?? report.platform,
    report.submittedAt ? `Sent ${report.submittedAt.slice(0, 10)}` : null,
    report.roadmapID ? report.roadmapID : null,
  ].filter(Boolean);
  for (const bit of bits) {
    const span = document.createElement("span");
    span.textContent = bit;
    metaEl.append(span);
  }

  linksEl.textContent = "";
  if (report.releaseURL && report.releaseURL.startsWith("https://cedartv.github.io/cedar-tv-updates/")) {
    const a = document.createElement("a");
    a.className = "inline-action";
    a.href = report.releaseURL;
    a.textContent = report.releasedIn ? `See ${report.releasedIn} release notes` : "See release notes";
    linksEl.append(a);
  }
  if (report.roadmapID) {
    const a = document.createElement("a");
    a.className = "inline-document-link";
    a.href = `/cedar-tv-updates/roadmap/#${encodeURIComponent(report.roadmapID)}`;
    a.textContent = `View ${report.roadmapID} on Roadmap`;
    linksEl.append(a);
  }
  if (report.discordURL && report.discordURL.startsWith("https://discord.com/channels/")) {
    const a = document.createElement("a");
    a.className = "inline-document-link";
    a.href = report.discordURL;
    a.textContent = "Open Discord thread";
    linksEl.append(a);
  }

  card.hidden = false;
};

const lookup = async (rawRef, updateUrl = false) => {
  const ref = rawRef.trim().toLowerCase();
  if (!REF_PATTERN.test(ref)) {
    card.hidden = true;
    message.textContent = "Enter an 8-character hexadecimal reference (for example, a7f3c912).";
    return;
  }
  if (updateUrl) {
    const next = new URL(location.href);
    next.searchParams.set("ref", ref);
    history.replaceState(null, "", next.toString());
  }
  message.textContent = "Checking status…";
  card.hidden = true;
  try {
    const response = await fetch(`${API_BASE}${encodeURIComponent(ref)}`, {
      credentials: "omit",
      referrerPolicy: "no-referrer",
    });
    if (response.status === 404) {
      message.textContent = `No active report was found for reference ${ref}.`;
      return;
    }
    if (response.status === 429) {
      message.textContent = "Too many lookups right now. Wait a minute and try again.";
      return;
    }
    const payload = await response.json().catch(() => ({}));
    if (!response.ok || !payload.report) {
      message.textContent = "Couldn’t load that report right now. Try again shortly.";
      return;
    }
    message.textContent = "";
    renderReport(payload.report);
  } catch {
    message.textContent = "Couldn’t reach the feedback service. Check your connection and try again.";
  }
};

form.addEventListener("submit", (event) => {
  event.preventDefault();
  lookup(input.value, true);
});

const initialRef = new URLSearchParams(location.search).get("ref");
if (initialRef) {
  input.value = initialRef.trim().slice(0, 8);
  lookup(initialRef, false);
}
