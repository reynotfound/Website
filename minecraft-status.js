/**
 * Live Minecraft server status via mcsrvstat.us — copy IP + optional count animation.
 */
(function () {
  const DEFAULT_HOST = "projectunderground.falixsrv.me";

  function parseCount(text) {
    const m = String(text).match(/(\d+)\s*\/\s*(\d+|\?)/);
    if (!m) return null;
    return { online: Number(m[1]) || 0, max: m[2] === "?" ? null : Number(m[2]) || 0 };
  }

  function animateCount(el, from, to, maxDisplay, duration) {
    if (!el || from === to) {
      el.textContent = maxDisplay != null ? `${to} / ${maxDisplay}` : `${to} / ?`;
      return;
    }
    const start = performance.now();
    function frame(now) {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - (1 - t) * (1 - t);
      const val = Math.round(from + (to - from) * eased);
      el.textContent = maxDisplay != null ? `${val} / ${maxDisplay}` : `${val} / ?`;
      if (t < 1) requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  async function fetchStatus(host) {
    const res = await fetch(`https://api.mcsrvstat.us/2/${encodeURIComponent(host)}`);
    if (!res.ok) throw new Error("bad response");
    return res.json();
  }

  function initRoot(root) {
    const host = root.dataset.mcHost || DEFAULT_HOST;
    const statusEl = root.querySelector("[data-mc-status]");
    const versionEl = root.querySelector("[data-mc-version]");
    const playersEl = root.querySelector("[data-mc-players]");
    const copyBtn = root.querySelector("[data-mc-copy-ip]");
    const hostLabel = root.querySelector("[data-mc-host-label]");

    if (hostLabel) hostLabel.textContent = host;

    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(host);
          const prev = copyBtn.textContent;
          copyBtn.textContent = "Copied!";
          setTimeout(() => {
            copyBtn.textContent = prev;
          }, 1600);
        } catch {
          copyBtn.textContent = "Copy failed";
          setTimeout(() => {
            copyBtn.textContent = "Copy IP";
          }, 1600);
        }
      });
    }

    let lastOnline = null;

    async function refresh() {
      try {
        const data = await fetchStatus(host);
        if (data && data.online) {
          if (statusEl) {
            statusEl.textContent = "ONLINE";
            statusEl.classList.add("online");
          }
          if (versionEl) versionEl.textContent = data.version || "—";
          const online = data.players?.online ?? 0;
          const max = data.players?.max ?? null;
          if (playersEl) {
            const prevText = playersEl.textContent;
            const prev = parseCount(prevText);
            const from = lastOnline != null ? lastOnline : prev ? prev.online : 0;
            animateCount(playersEl, from, online, max, 420);
            lastOnline = online;
          }
        } else {
          if (statusEl) {
            statusEl.textContent = "OFFLINE";
            statusEl.classList.remove("online");
          }
          if (playersEl) {
            playersEl.textContent = "0 / 0";
            lastOnline = 0;
          }
          if (versionEl) versionEl.textContent = "—";
        }
      } catch {
        if (statusEl) {
          statusEl.textContent = "UNAVAILABLE";
          statusEl.classList.remove("online");
        }
        if (playersEl) playersEl.textContent = "-- / --";
      }
    }

    refresh();
    setInterval(refresh, 30000);
  }

  function boot() {
    document.querySelectorAll("[data-pu-mc-live]").forEach(initRoot);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
