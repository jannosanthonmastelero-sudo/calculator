// Full screen for the project tabs, plus a "Back to CV" link that returns to the CV tab
(function () {
  const root = document.documentElement;
  if (!root.requestFullscreen) return connect(); // e.g. iPhone Safari

  const btn = document.createElement("button");
  btn.type = "button";
  btn.textContent = "⛶ Full screen";
  btn.style.cssText = "position:fixed;top:12px;right:12px;z-index:100;padding:8px 14px;border-radius:99px;border:1px solid #f5c76b;background:#110e1c;color:#f5c76b;font:inherit;cursor:pointer";
  document.body.appendChild(btn);

  const enter = () => root.requestFullscreen().catch(() => {});
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    document.fullscreenElement ? document.exitFullscreen() : enter();
    btn.blur();
  });
  document.addEventListener("fullscreenchange", () => {
    btn.textContent = document.fullscreenElement ? "✕ Exit full screen" : "⛶ Full screen";
  });

  // Browsers only allow full screen after a click or key press, so use the first one
  const first = (e) => {
    if (e.key === "Escape" || e.target === btn || e.target.closest?.(".back")) return;
    removeEventListener("click", first, true);
    removeEventListener("keydown", first, true);
    enter();
  };
  addEventListener("click", first, true);
  addEventListener("keydown", first, true);
  connect();

  function connect() {
    const back = document.querySelector(".back");
    if (back) back.addEventListener("click", (e) => {
      if (!window.opener || window.opener.closed) return; // opened directly: follow the link
      e.preventDefault();
      window.opener.focus();
      window.close();
    });
  }
})();
