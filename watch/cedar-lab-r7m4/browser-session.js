// This module is only started on a dedicated, server-configured Cedar playback
// origin. The marker chooses the UI, not the permissions; the host checks every
// read against the Secure, HttpOnly, SameSite=Strict cookie and current policy.
export function isPlaybackOrigin(marker, win = window) {
  const {origin, protocol, hostname, search, hash} = win.location;
  return !!marker && marker === origin && protocol === 'https:' && win.isSecureContext &&
    win.top === win && !/(^|\.)github\.io\.?$/i.test(hostname) && !search && !hash;
}

async function request(route, body, keepalive = false) {
  const response = await fetch('/v1/web/' + route, {
    method: body ? 'POST' : 'GET',
    credentials: 'same-origin', mode: 'same-origin', redirect: 'error', cache: 'no-store',
    // WebKit needs this on POST to send the exact Origin even on a page with
    // a no-referrer policy. Never share a referrer with any other host.
    referrerPolicy: body ? 'same-origin' : 'no-referrer',
    keepalive, signal: keepalive ? undefined : AbortSignal.timeout(8000),
    ...(body ? { headers: {'Content-Type':'application/json'}, body: JSON.stringify(body) } : {}),
  });
  if (!response.ok) throw Object.assign(new Error('Request failed'), {status: response.status});
  return {status: response.status, data: response.status === 204 ? null : await response.json()};
}

function validateExpiry(until, lifetime) {
  const now = Date.now();
  if (!Number.isSafeInteger(until) || until <= now || until - now > lifetime + 5000)
    throw new Error('Invalid expiry');
  return until;
}

// Every list is issued by the trusted host. The browser never proposes IDs.
// Missing is the previous single-film protocol; null and empty are not that protocol.
export function approvedRoster(response) {
  if (!Object.hasOwn(response,'approvedItemIDs')) return null;
  const ids = response.approvedItemIDs;
  if (!Array.isArray(ids) || !ids.length || ids.length > 12 || new Set(ids).size !== ids.length ||
      !ids.every(id => typeof id === 'string' && /^[A-Za-z0-9_-]{1,80}$/.test(id)))
    throw new Error('Invalid approval');
  return Object.freeze([...ids].sort());
}
export function sameRoster(a,b) {
  return a === b || (!!a && !!b && a.length === b.length && a.every((id,i) => id === b[i]));
}

// Secrets stay in this closure. No query parameters, browser storage, console
// output or account credentials. A revision check discards every stale result.
export function createBrowserSession({marker, win = window, onChange, project, api = request}) {
  if (!isPlaybackOrigin(marker, win)) throw new Error('A private Cedar host is required');
  let reloading = false;
  let state = {stage:'checking'}, revision = 0, poll, expiry, claim, current, retryCookie = false, checking = false;
  function publish(stage, extra = {}) {
    state = Object.freeze({stage, ...extra});
    onChange(state);
  }
  function clear() {
    clearTimeout(poll);
    clearTimeout(expiry);
    checking = reloading = false;
    current = claim = null;
    retryCookie = false;
    return ++revision;
  }
  function end(stage) { clear(); publish(stage); }
  function deadline(until, attempt) {
    clearTimeout(expiry);
    expiry = setTimeout(() => {
      if (attempt !== revision) return;
      if (claim) disconnect(true);
      else end('ended');
    }, Math.max(0, until - Date.now()));
  }
  function fail(error, attempt, initial = false) {
    if (attempt !== revision) return;
    if (error?.status === 401) return end(initial ? 'idle' : 'revoked');
    if (error?.status === 410) return end('expired');
    if (error?.status === 409 && ['pending','requesting'].includes(state.stage)) {
      // Another tab has already obtained an HttpOnly session for this origin.
      // Retire this tab’s unused code, not the newly approved shared cookie.
      if (claim) api('disconnect', {claim}, true).catch(() => {});
      clear();
      return restore();
    }
    if (claim) {
      // The response may have been lost after redemption. Don't leave an
      // untracked code or a silently accepted cookie while showing an error.
      return disconnect(false, error?.status === 429 ? 'limited' : 'error');
    }
    end(error?.status === 429 ? 'limited' : error?.status === 404 ? 'missing' : 'error');
  }
  async function verify(attempt) {
    if (attempt !== revision || checking || state.stage !== 'ready') return;
    if (state.until <= Date.now()) return end('ended');
    checking = true;
    clearTimeout(poll);
    try {
      const {status, data} = await api('session');
      if (attempt !== revision) return;
      checking = false;
      if (status !== 200 || data?.status !== 'paired' || data.expiresAt !== state.until ||
          !sameRoster(approvedRoster(data),state.roster)) return end('revoked');
      if (Date.now() >= state.until) return end('ended');
      poll = setTimeout(() => verify(attempt), 3000);
    } catch (error) { return fail(error, attempt); }
  }
  async function load(attempt, confirmed, fromClaim = false) {
    if (attempt !== revision) return;
    if (confirmed?.status !== 'paired') throw new Error('Missing confirmation');
    const until = validateExpiry(confirmed.expiresAt, 900000);
    publish('loading', {until});
    deadline(until, attempt);
    let roster = approvedRoster(confirmed);
    if (fromClaim) {
      // A legacy claim may not describe its signed collection. Read back the
      // actual cookie before exposing any titles, even when a claim did list them.
      const fresh = await api('session');
      if (attempt !== revision) return;
      if (fresh.status !== 200 || fresh.data?.status !== 'paired' || fresh.data.expiresAt !== until)
        return end('revoked');
      const active = approvedRoster(fresh.data);
      if (roster && !sameRoster(roster,active)) return end('revoked');
      if (Date.now() >= until) return end('ended');
      roster = active;
    }
    return loadCatalog(attempt,until,roster);
  }
  async function loadCatalog(attempt,until,roster,refresh = false) {
    const {status, data} = await api('catalog');
    if (attempt !== revision) return;
    if (status !== 200 || data?.expiresAt !== until) throw new Error('Changed grant');
    if (Date.now() >= until) return end('ended');
    if (!sameRoster(roster,approvedRoster(data))) return end('revoked');
    const result = project(data,roster);
    const items = Object.freeze(Array.isArray(result) ? result : [result]);
    publish('ready', {until, roster, items, refresh});
    if (!refresh) poll = setTimeout(() => verify(attempt), 3000);
  }
  // A retry may restore omitted titles, never extend a grant. Do not erase
  // in-page progress by restoring the whole browser for a partial catalog.
  async function reloadAvailable() {
    const {stage,until,roster,items} = state;
    if (stage !== 'ready' || !roster || items.length >= roster.length || reloading) return;
    if (until <= Date.now()) return end('ended');
    const attempt = revision;
    reloading = true;
    try {
      const {status,data} = await api('session');
      if (attempt !== revision) return;
      if (status !== 200 || data?.status !== 'paired' || data.expiresAt !== until ||
          !sameRoster(approvedRoster(data),roster)) return end('revoked');
      if (Date.now() >= until) return end('ended');
      await loadCatalog(attempt,until,roster,true);
    } catch (error) { return fail(error,attempt); }
    finally { if (attempt === revision) reloading = false; }
  }
  async function restore() {
    if (claim || state.stage === 'disconnecting') return;
    const attempt = clear();
    publish('checking');
    try {
      const {status, data} = await api('session');
      if (status !== 200) throw new Error('Invalid session');
      await load(attempt, data);
    } catch (error) { return fail(error, attempt, state.stage === 'checking'); }
  }
  async function redeem(attempt) {
    if (attempt !== revision || !claim) return;
    if (state.until <= Date.now()) return disconnect(true);
    try {
      current = api('claim', {claim});
      const {status, data} = await current;
      if (attempt !== revision) return;
      if (status === 202 && data?.status === 'pending') {
        poll = setTimeout(() => redeem(attempt), 1500);
        return;
      }
      if (status !== 200 || data?.status !== 'paired') throw new Error('Invalid approval');
      claim = current = null;
      await load(attempt, data, true);
    } catch (error) { return fail(error, attempt); }
  }
  async function pair() {
    if (!['idle','expired','revoked','ended'].includes(state.stage)) return;
    const attempt = clear();
    publish('requesting');
    try {
      current = api('pair', {});
      const {status, data} = await current;
      if (attempt !== revision) return;
      if (status !== 201 || typeof data?.code !== 'string' || !/^\d{6}$/.test(data.code) ||
          typeof data.claim !== 'string' || !/^[\w-]{43}$/.test(data.claim)) throw new Error('Invalid response');
      claim = data.claim;
      current = null;
      const until = validateExpiry(data.expiresAt, 180000);
      publish('pending', {code:data.code, until});
      deadline(until, attempt);
      poll = setTimeout(() => redeem(attempt), 1500);
    } catch (error) { return fail(error, attempt); }
  }
  async function disconnect(expired = false, target = expired ? 'expired' : 'idle') {
    if (state.stage === 'disconnecting') return;
    let proof = claim;
    const inFlight = current;
    let alsoCookie = retryCookie;
    const attempt = clear();
    publish('disconnecting'); // Scrub visible titles and stop playback immediately.
    try {
      const result = await inFlight?.catch(() => null);
      if (attempt !== revision) return;
      if (result?.status === 201 && typeof result.data?.claim === 'string' && /^[\w-]{43}$/.test(result.data.claim))
        proof = result.data.claim;
      alsoCookie ||= !proof || result?.data?.status === 'paired' || !!(inFlight && !result);
      if (proof && result?.data?.status !== 'paired') {
        if ((await api('disconnect', {claim:proof})).status !== 204) throw new Error('Not cancelled');
        if (attempt !== revision) return;
      }
      // An in-flight exchange may have set a cookie even if the network
      // response was not received. End that grant as well, not just the code.
      if (alsoCookie) {
        if ((await api('disconnect', {})).status !== 204) throw new Error('Not disconnected');
      }
      if (attempt === revision) end(target);
    } catch {
      if (attempt !== revision) return;
      claim = proof;
      retryCookie = alsoCookie;
      publish('retry');
    }
  }
  function suspend() {
    if (claim) api('disconnect', {claim}, true).catch(() => {});
    if (retryCookie) api('disconnect', {}, true).catch(() => {});
    end('suspended');
  }
  return {
    pair, restore, reloadAvailable, suspend, disconnect:() => disconnect(),
    refresh() {
      if (state.stage === 'ready') return verify(revision);
      if (state.stage === 'pending' && state.until <= Date.now()) return disconnect(true);
    },
    canPlay(path) {
      if (state.stage !== 'ready') return false;
      if (state.until <= Date.now()) { end('ended'); return false; }
      return state.items.some(item => path === item.playbackPath);
    },
  };
}
