// Sends bug reports and feature requests to the Cedar feedback service, which posts them in the Cedar
// Discord's public forums. Staff-only details and optional bug attachments stay private.
// Nothing is stored in the browser.
const ENDPOINT = "https://cedar-feedback.cedar-feedback.workers.dev/v1/feedback";
const ATTACHMENTS_ENDPOINT = "https://cedar-feedback.cedar-feedback.workers.dev/v1/feedback/attachments";
const MAX_FILES = 3;
const MAX_FILE_BYTES = 25 * 1024 * 1024;

const form = document.querySelector("[data-feedback-form]");
const statusLine = document.querySelector("[data-feedback-status]");
const done = document.querySelector("[data-feedback-done]");
const submitButton = form.querySelector('button[type="submit"]');
const bugOnlyGroup = form.querySelector("[data-bug-only]");
const fileInput = form.querySelector("[data-feedback-files]");
const fileList = form.querySelector("[data-feedback-file-list]");
const copyButton = done.querySelector("[data-feedback-copy]");
const statusLink = done.querySelector("[data-feedback-status-link]");
const appLink = done.querySelector("[data-feedback-app-link]");
const ticketWrap = done.querySelector("[data-feedback-ticket-wrap]");
const ticketEl = done.querySelector("[data-feedback-ticket]");
const openedAt = Date.now();
let selectedFiles = [];
let lastReference = "";

const { cedarT } = window;
const t = typeof cedarT === "function" ? cedarT : (value) => value;
const errorMessages = {
  invalid_title: t("Add a short summary (at least 3 characters)."),
  invalid_details: t("Add a few more details (at least 10 characters)."),
  invalid_platform: t("Choose which app this is about."),
  invalid_app_version: t("The app version should look like 1.0.0 (98)."),
  invalid_staff_only: t("Shorten the staff-only details to 1,000 characters."),
  unsupported_attachment_type: t("Attachments must be JPG, PNG, WebP, GIF, MP4, MOV, or WebM."),
  attachment_too_large: t("Each attachment must be 25 MB or smaller."),
  rate_limited: t("That was quick. Wait a minute, then try again."),
  daily_limit_reached: t("You’ve sent a lot today. Please try again tomorrow."),
};

const renderFiles = () => {
  if (!fileList) return;
  fileList.textContent = "";
  fileList.hidden = selectedFiles.length === 0;
  selectedFiles.forEach((file, index) => {
    const item = document.createElement("li");
    const name = document.createElement("span");
    const mb = (file.size / (1024 * 1024)).toFixed(1);
    name.textContent = `${file.name} (${mb} MB)`;
    const remove = document.createElement("button");
    remove.type = "button";
    remove.textContent = t("Remove");
    remove.addEventListener("click", () => {
      selectedFiles = selectedFiles.filter((_, idx) => idx !== index);
      renderFiles();
    });
    item.append(name, remove);
    fileList.append(item);
  });
};

const syncKind = () => {
  const kind = form.elements.kind.value;
  form.elements.title.placeholder = form.elements.title.dataset[kind === "bug" ? "kindPlaceholderBug" : "kindPlaceholderFeature"];
  const label = form.querySelector("[data-kind-label-bug]");
  label.textContent = label.dataset[kind === "bug" ? "kindLabelBug" : "kindLabelFeature"];
  if (bugOnlyGroup) bugOnlyGroup.hidden = kind !== "bug";
};

const localProblem = () => {
  const { platform, title, details } = form.elements;
  if (!platform.value) return [platform, errorMessages.invalid_platform];
  if (title.value.trim().length < 3) return [title, errorMessages.invalid_title];
  if (details.value.trim().length < 10) return [details, errorMessages.invalid_details];
  return null;
};

if (fileInput) {
  fileInput.addEventListener("change", () => {
    const incoming = Array.from(fileInput.files ?? []);
    for (const file of incoming) {
      if (selectedFiles.length >= MAX_FILES) {
        statusLine.textContent = t("You can attach up to 3 files.");
        break;
      }
      if (file.size > MAX_FILE_BYTES) {
        statusLine.textContent = errorMessages.attachment_too_large;
        continue;
      }
      selectedFiles.push(file);
    }
    fileInput.value = "";
    renderFiles();
  });
}

// Links such as feedback/?kind=feature open the form on that choice.
const requestedKind = new URLSearchParams(location.search).get("kind");
if (requestedKind === "bug" || requestedKind === "feature") {
  form.elements.kind.value = requestedKind;
  syncKind();
}

form.addEventListener("change", (event) => {
  if (event.target.name === "kind") syncKind();
});

const uploadAttachments = async () => {
  const ids = [];
  for (const file of selectedFiles) {
    const response = await fetch(ATTACHMENTS_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": file.type || "application/octet-stream",
        "X-File-Name": file.name,
      },
      body: file,
      credentials: "omit",
      referrerPolicy: "no-referrer",
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) {
      if (response.status === 503 && result.error === "attachments_not_configured") continue;
      throw new Error(errorMessages[result.error] ?? t("Couldn’t upload an attachment. Try removing it or sending again."));
    }
    if (result.attachmentID) ids.push(result.attachmentID);
  }
  return ids;
};

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const problem = localProblem();
  if (problem) {
    statusLine.textContent = problem[1];
    problem[0].focus();
    return;
  }
  const value = (name) => form.elements[name]?.value.trim() ?? "";
  const kind = form.elements.kind.value;
  const payload = {
    schemaVersion: 1,
    kind,
    platform: value("platform"),
    title: value("title"),
    details: value("details"),
    elapsedMs: Date.now() - openedAt,
    publicPost: true,
  };
  if (value("staffOnly")) payload.staffOnly = value("staffOnly");
  if (value("appVersion")) payload.appVersion = value("appVersion");
  if (kind === "bug" && value("deviceModel")) payload.deviceModel = value("deviceModel");
  if (kind === "bug" && value("osVersion")) payload.osVersion = value("osVersion");
  if (form.elements.website.value) payload.website = form.elements.website.value;

  submitButton.disabled = true;
  statusLine.textContent = selectedFiles.length && kind === "bug" ? t("Uploading attachments…") : t("Sending…");
  try {
    if (kind === "bug" && selectedFiles.length) {
      const attachmentIDs = await uploadAttachments();
      if (attachmentIDs.length) payload.attachmentIDs = attachmentIDs;
      statusLine.textContent = t("Sending…");
    }
    const response = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      credentials: "omit",
      referrerPolicy: "no-referrer",
    });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(errorMessages[result.error] ?? t("That didn’t send. Please try again, or post it on Discord."));
    form.reset();
    selectedFiles = [];
    renderFiles();
    syncKind();
    statusLine.textContent = "";
    form.hidden = true;
    lastReference = result.reference ?? "";
    done.querySelector("[data-feedback-reference]").textContent = lastReference;
    if (ticketWrap && ticketEl) {
      const ticketID = typeof result.ticketID === "string" ? result.ticketID : "";
      ticketEl.textContent = ticketID;
      ticketWrap.hidden = !ticketID;
    }
    if (statusLink && lastReference) {
      statusLink.href = `/cedar-tv-updates/feedback/status/?ref=${encodeURIComponent(lastReference)}`;
    }
    if (appLink && lastReference) {
      appLink.href = `cedar://feedback/track?ref=${encodeURIComponent(lastReference)}`;
    }
    // Only a Discord link from the service is offered as the post.
    const post = typeof result.postURL === "string" && result.postURL.startsWith("https://discord.com/channels/") ? result.postURL : null;
    done.querySelector("[data-feedback-post]").hidden = !post;
    if (post) done.querySelector("[data-feedback-post-link]").href = post;
    done.hidden = false;
    done.focus();
  } catch (error) {
    statusLine.textContent = error instanceof TypeError
      ? t("Couldn’t reach the feedback service. Check your connection and try again.")
      : error.message;
  } finally {
    submitButton.disabled = false;
  }
});

if (copyButton) {
  copyButton.addEventListener("click", async () => {
    if (!lastReference || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(lastReference);
      copyButton.textContent = t("Copied");
      setTimeout(() => { copyButton.textContent = t("Copy reference"); }, 2000);
    } catch {
      // Clipboard unavailable in this context.
    }
  });
}

document.querySelector("[data-feedback-again]").addEventListener("click", () => {
  done.hidden = true;
  form.hidden = false;
  form.elements.title.focus();
});

syncKind();
form.hidden = false;
