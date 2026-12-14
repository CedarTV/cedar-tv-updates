export function mountTieCatalogBrowser({ document, api, onClose, onTitle }) {
  const { AbortController } = document.defaultView;

  function element(tag, text) {
    const node = document.createElement(tag);
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function button(text, action) {
    const node = element("button", text);
    node.type = "button";
    node.addEventListener("click", action);
    return node;
  }

  const dialog = element("dialog");
  dialog.className = "ties-catalog-browser";
  dialog.setAttribute("aria-labelledby", "tie-catalog-title");

  const heading = element("h2", "Tie catalogs");
  heading.id = "tie-catalog-title";
  heading.tabIndex = -1;

  const backButton = button("Back to catalogs", showCatalogs);
  const closeButton = button("Close", close);
  const status = element("p");
  status.setAttribute("role", "status");
  const content = element("div");

  dialog.append(heading, backButton, closeButton, status, content);

  let trigger = null;
  let activeRequest = null;
  let sessionOpen = false;

  function abortRequest() {
    const request = activeRequest;
    activeRequest = null;
    request?.abort();
  }

  function finishClose() {
    if (!sessionOpen) return;
    sessionOpen = false;
    abortRequest();

    const previousTrigger = trigger;
    trigger = null;
    dialog.remove();
    if (previousTrigger?.isConnected) previousTrigger.focus();
    onClose?.();
  }

  function close() {
    if (!sessionOpen) return;
    if (dialog.open) dialog.close();
    finishClose();
  }

  dialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    close();
  });

  dialog.addEventListener("close", () => {
    if (!dialog.open) finishClose();
  });

  async function load({ route, body, title, loading, failure, render }) {
    if (!sessionOpen || !dialog.open) return;
    abortRequest();

    const request = new AbortController();
    activeRequest = request;
    const isCurrent = () => activeRequest === request && dialog.open;

    heading.textContent = title;
    backButton.hidden = route === "catalogs";
    status.textContent = loading;
    heading.focus();
    content.replaceChildren();
    content.setAttribute("aria-busy", "true");

    try {
      const result = await api(route, body, request.signal);
      if (!isCurrent()) return;
      status.textContent = "";
      render(result);
    } catch (error) {
      if (!isCurrent()) return;
      if (error?.status === 401 || error?.status === 404) {
        status.textContent = "This catalog is no longer available.";
        return;
      }
      status.textContent = failure;
      content.replaceChildren(
        button("Retry", () => load({ route, body, title, loading, failure, render })),
      );
    } finally {
      if (isCurrent()) {
        activeRequest = null;
        content.removeAttribute("aria-busy");
      }
    }
  }

  function showCatalogs() {
    return load({
      route: "catalogs",
      body: {},
      title: "Tie catalogs",
      loading: "Loading catalogs…",
      failure: "Couldn’t load catalogs.",
      render({ catalogs }) {
        if (!Array.isArray(catalogs)) throw new Error("Invalid catalogs");
        if (catalogs.length === 0) {
          status.textContent = "No browseable catalogs.";
          return;
        }

        const list = element("ul");
        for (const catalog of catalogs.slice(0, 64)) {
          const row = element("li");
          row.className = "ties-catalog-row";
          row.append(
            button(`${catalog.name} (${catalog.type === "series" ? "TV Shows" : "Movies"})`, () => showCatalog(catalog)),
          );
          list.append(row);
        }
        content.append(list);
        if (catalogs.length > 64) status.textContent = "Showing 64 catalogs.";
      },
    });
  }

  function showCatalog({ id, name }) {
    return load({
      route: "catalog",
      body: { id },
      title: name,
      loading: "Loading catalog…",
      failure: "Couldn’t load this catalog.",
      render({ items }) {
        if (!Array.isArray(items)) throw new Error("Invalid results");
        if (items.length === 0) {
          status.textContent = "This catalog is empty.";
          return;
        }

        const list = element("ul");
        for (const item of items.slice(0, 20)) {
          const card = element("li");
          card.append(onTitle ? button(item.name,()=>{close();onTitle(item);}) : element("h3", item.name), element("p", item.type === "series" ? "TV Show" : "Movie"));
          list.append(card);
        }
        content.append(list);
        if (items.length > 20) status.textContent = "Showing 20 titles.";
      },
    });
  }

  function open(opener = document.activeElement) {
    if (sessionOpen) return;
    trigger = opener;
    document.body.append(dialog);
    dialog.showModal();
    sessionOpen = true;
    showCatalogs();
  }

  return { open, close };
}
