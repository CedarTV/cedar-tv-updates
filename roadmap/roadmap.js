// Public Cedar Roadmap & Known Issues backed by edge-cached GET /v1/roadmap.
// Zero browser storage, zero client tracking; vote counts are synced from Discord.
const FEED_URL = "https://cedar-feedback.cedar-feedback.workers.dev/v1/roadmap";
const APPLE_PLATFORMS = new Set(["iphone", "ipad", "apple-tv", "mac"]);
const PLATFORM_LABELS = {
  iphone: "iPhone",
  ipad: "iPad",
  "apple-tv": "Apple TV",
  mac: "Mac",
  "android-tv": "Android TV",
  "cedar-server": "Cedar Server",
  radio: "Cedar Radio",
  website: "Website",
};

const GROUPS = [
  { id: "in-progress", title: "In progress", match: (item) => item.status === "in-progress" },
  { id: "planned", title: "Planned", match: (item) => item.status === "planned" || item.status === "considering" },
  { id: "known", title: "Known issues", match: (item) => item.kind === "bug" && item.status === "investigating" },
  { id: "shipped", title: "Recently shipped", match: (item) => item.status === "shipped" || item.status === "fixed" },
];

const statusEl = document.querySelector("[data-roadmap-status]");
const sectionsEl = document.querySelector("[data-roadmap-sections]");
const searchInput = document.querySelector("[data-roadmap-search]");
const platformButtons = [...document.querySelectorAll("[data-roadmap-platforms] button")];

let allItems = [];
let selectedPlatform = "all";

const matchesPlatform = (item) => {
  if (selectedPlatform === "all") return true;
  const list = item.platforms ?? [];
  if (selectedPlatform === "apple") return list.some((p) => APPLE_PLATFORMS.has(p));
  return list.includes(selectedPlatform);
};

const matchesQuery = (item, query) => {
  if (!query) return true;
  const hay = `${item.id} ${item.title} ${item.summary ?? ""} ${item.description ?? ""} ${item.shippedIn ?? ""}`.toLowerCase();
  return hay.includes(query);
};

const render = () => {
  const query = searchInput.value.trim().toLowerCase();
  const filtered = allItems.filter((item) => matchesPlatform(item) && matchesQuery(item, query));
  sectionsEl.textContent = "";

  if (!filtered.length) {
    statusEl.textContent = allItems.length ? "No roadmap items match that filter." : "No public roadmap items yet.";
    return;
  }
  statusEl.textContent = `${filtered.length} ${filtered.length === 1 ? "item" : "items"}`;

  for (const group of GROUPS) {
    const items = filtered.filter(group.match);
    if (!items.length) continue;
    const section = document.createElement("section");
    section.className = "roadmap-group";
    const heading = document.createElement("h2");
    heading.textContent = `${group.title} (${items.length})`;
    const list = document.createElement("ul");
    list.className = "roadmap-list";

    for (const item of items) {
      const li = document.createElement("li");
      li.className = "roadmap-row";
      li.id = item.id;

      const main = document.createElement("div");
      main.className = "roadmap-row-main";
      const idEl = document.createElement("span");
      idEl.className = "roadmap-id";
      idEl.textContent = item.id;
      const titleEl = document.createElement("h3");
      titleEl.textContent = item.title;
      main.append(idEl, titleEl);

      if (item.summary) {
        const p = document.createElement("p");
        p.textContent = item.summary;
        main.append(p);
      }

      const meta = document.createElement("div");
      meta.className = "roadmap-meta";
      for (const platform of item.platforms ?? []) {
        const pill = document.createElement("span");
        pill.className = "roadmap-pill";
        pill.textContent = PLATFORM_LABELS[platform] ?? platform;
        meta.append(pill);
      }
      if (item.votes > 0) {
        const votes = document.createElement("span");
        votes.className = "roadmap-votes";
        votes.textContent = `${item.votes} votes on Discord`;
        meta.append(votes);
      }
      if (item.shippedIn && (item.status === "shipped" || item.status === "fixed")) {
        if (item.releaseURL && item.releaseURL.startsWith("https://cedartv.github.io/cedar-tv-updates/")) {
          const link = document.createElement("a");
          link.className = "roadmap-shipped-link";
          link.href = item.releaseURL;
          link.textContent = `Shipped in ${item.shippedIn} →`;
          meta.append(link);
        } else {
          const shipped = document.createElement("span");
          shipped.className = "roadmap-shipped";
          shipped.textContent = `Shipped in ${item.shippedIn}`;
          meta.append(shipped);
        }
      } else {
        const voteLink = document.createElement("a");
        voteLink.className = "roadmap-discord-link";
        voteLink.href = item.discordURL && item.discordURL.startsWith("https://discord.com/channels/")
          ? item.discordURL
          : "https://discord.gg/FDjx57bjdE";
        voteLink.textContent = "Vote in Discord ↗";
        meta.append(voteLink);
      }

      li.append(main, meta);
      list.append(li);
    }

    section.append(heading, list);
    sectionsEl.append(section);
  }
};

platformButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    selectedPlatform = btn.dataset.platform;
    platformButtons.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
    render();
  });
});

searchInput.addEventListener("input", render);

(async () => {
  try {
    const response = await fetch(FEED_URL, { credentials: "omit", referrerPolicy: "no-referrer" });
    if (!response.ok) throw new Error("Feed error");
    const data = await response.json();
    allItems = Array.isArray(data.items) ? data.items : [];
    render();
    if (location.hash) {
      const target = document.getElementById(location.hash.slice(1));
      if (target) target.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  } catch {
    statusEl.textContent = "Couldn’t load the live roadmap right now. Check Discord or Release notes instead.";
  }
})();
