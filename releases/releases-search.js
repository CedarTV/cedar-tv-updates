// Client-side search & filter over /releases/search-index.json (strict CSP: connect-src 'self').
const INDEX_URL = "search-index.json";
const KIND_LABELS = { new: "New", improved: "Improved", fixed: "Fixed", known: "Known issue" };
const DEVICE_LABELS = { iphone: "iPhone", ipad: "iPad", "apple-tv": "Apple TV", mac: "Mac", "android-tv": "Android TV" };

const root = document.querySelector("[data-release-search]");
if (root) {
  const input = root.querySelector("[data-release-query]");
  const platformButtons = [...root.querySelectorAll("[data-release-platform]")];
  const kindButtons = [...root.querySelectorAll("[data-release-kind]")];
  const statusEl = root.querySelector("[data-release-search-status]");
  const resultsEl = root.querySelector("[data-release-search-results]");

  let entries = [];
  let loaded = false;
  let platform = "all";
  let kind = "all";

  const ensureLoaded = async () => {
    if (loaded) return;
    loaded = true;
    statusEl.textContent = "Loading changelog index…";
    try {
      const response = await fetch(INDEX_URL, { credentials: "omit" });
      if (!response.ok) throw new Error("fetch failed");
      const data = await response.json();
      entries = Array.isArray(data.entries) ? data.entries : [];
      statusEl.textContent = "";
    } catch {
      statusEl.textContent = "Couldn’t load the changelog search index.";
    }
  };

  const render = () => {
    const query = input.value.trim().toLowerCase();
    const active = query !== "" || platform !== "all" || kind !== "all";
    resultsEl.textContent = "";
    if (!active) {
      statusEl.textContent = "";
      resultsEl.hidden = true;
      return;
    }

    const matches = entries.filter((entry) => {
      if (platform !== "all" && !(entry.devices ?? []).includes(platform)) return false;
      if (kind !== "all" && entry.kind !== kind) return false;
      if (!query) return true;
      const hay = `${entry.version} build ${entry.build} ${entry.section} ${entry.name ?? ""} ${entry.text} ${(entry.refs ?? []).join(" ")}`.toLowerCase();
      return hay.includes(query);
    });

    if (!matches.length) {
      resultsEl.hidden = true;
      if (/^[0-9a-f]{8}$/i.test(query)) {
        statusEl.textContent = `No shipped release lists reference ${query} yet. `;
        const a = document.createElement("a");
        a.href = `/cedar-tv-updates/feedback/status/?ref=${encodeURIComponent(query.toLowerCase())}`;
        a.textContent = "Check its live status →";
        statusEl.append(a);
      } else {
        statusEl.textContent = "No release notes match that filter.";
      }
      return;
    }

    const capped = matches.slice(0, 60);
    statusEl.textContent = matches.length > capped.length
      ? `Showing ${capped.length} of ${matches.length} matching notes`
      : `${matches.length} matching ${matches.length === 1 ? "note" : "notes"}`;

    for (const entry of capped) {
      const li = document.createElement("li");
      li.className = `release-search-row release-search-${entry.kind}`;

      const top = document.createElement("div");
      top.className = "release-search-row-meta";
      const badge = document.createElement("span");
      badge.className = "release-search-kind";
      badge.textContent = KIND_LABELS[entry.kind] ?? entry.kind;
      const buildLink = document.createElement("a");
      buildLink.className = "release-search-build";
      buildLink.href = entry.url;
      buildLink.textContent = `${entry.version} (Build ${entry.build})`;
      const devices = document.createElement("span");
      devices.className = "release-search-devices";
      devices.textContent = (entry.devices ?? []).map((d) => DEVICE_LABELS[d] ?? d).join(" · ");
      top.append(badge, buildLink, devices);

      if (entry.refs?.length) {
        for (const ref of entry.refs) {
          const refLink = document.createElement("a");
          refLink.className = "release-search-ref";
          refLink.href = ref.startsWith("CDR-")
            ? `/cedar-tv-updates/roadmap/#${encodeURIComponent(ref)}`
            : `/cedar-tv-updates/feedback/status/?ref=${encodeURIComponent(ref)}`;
          refLink.textContent = ref;
          top.append(refLink);
        }
      }

      const body = document.createElement("p");
      if (entry.name) {
        const strong = document.createElement("strong");
        strong.textContent = `${entry.name} — `;
        body.append(strong);
      }
      body.append(document.createTextNode(entry.text));

      li.append(top, body);
      resultsEl.append(li);
    }
    resultsEl.hidden = false;
  };

  input.addEventListener("focus", ensureLoaded, { once: true });
  input.addEventListener("input", async () => {
    await ensureLoaded();
    render();
  });

  platformButtons.forEach((btn) => {
    btn.addEventListener("click", async () => {
      await ensureLoaded();
      platform = btn.dataset.releasePlatform;
      platformButtons.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      render();
    });
  });

  kindButtons.forEach((btn) => {
    btn.addEventListener("click", async () => {
      await ensureLoaded();
      kind = btn.dataset.releaseKind;
      kindButtons.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      render();
    });
  });
}
