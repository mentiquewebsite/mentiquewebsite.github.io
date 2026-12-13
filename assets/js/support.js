/* Mentique support widget. Floating chat that raises a ticket (emails admin, CC user).
   Self-contained: injects its own styles so it works on any page (incl. the homepage). */
(function () {
  var API = (window.MENTIQUE_API_BASE || "https://mentique-api.mentique-support.workers.dev").replace(/\/$/, "");
  if (document.getElementById("mq-support")) return;

  var css = document.createElement("style");
  css.textContent = [
    "#mq-support{position:fixed;right:20px;bottom:20px;z-index:120;font-family:var(--f-sans,'Geist','Segoe UI',system-ui,sans-serif)}",
    "#mq-fab{display:flex;align-items:center;gap:9px;border:0;border-radius:999px;padding:13px 18px;font-weight:600;font-size:.95rem;color:#fff;cursor:pointer;background:linear-gradient(135deg,#9a6bff,#6a3ce6);box-shadow:0 12px 34px -12px rgba(139,92,246,.9)}",
    "#mq-fab svg{width:19px;height:19px}",
    "#mq-fab:hover{transform:translateY(-2px);transition:transform .2s}",
    "#mq-panel{position:absolute;right:0;bottom:64px;width:min(340px,calc(100vw - 40px));background:var(--bg-2,#0d0920);color:var(--ink,#f5f2ff);border:1px solid var(--line-2,rgba(255,255,255,.16));border-radius:18px;box-shadow:0 30px 70px -30px rgba(0,0,0,.8);overflow:hidden;display:none}",
    "#mq-panel.open{display:block}",
    "#mq-h{padding:16px 18px;background:linear-gradient(135deg,#9a6bff,#6a3ce6);color:#fff}",
    "#mq-h b{font-size:1.02rem}#mq-h p{margin:3px 0 0;font-size:.82rem;opacity:.9}",
    "#mq-b{padding:16px 18px;display:grid;gap:10px}",
    "#mq-b label{font-size:.78rem;color:var(--ink-2,#bdb5dc)}",
    "#mq-b input,#mq-b textarea{width:100%;background:var(--bg-3,#141030);border:1px solid var(--line-2,rgba(255,255,255,.16));border-radius:12px;padding:11px 13px;color:var(--ink,#f5f2ff);font:inherit;font-size:.92rem;resize:vertical}",
    "#mq-b input:focus,#mq-b textarea:focus{outline:none;border-color:#b79cff}",
    "#mq-send{border:0;border-radius:12px;padding:12px;font-weight:600;color:#fff;background:linear-gradient(135deg,#9a6bff,#6a3ce6);cursor:pointer}",
    "#mq-send:disabled{opacity:.6}",
    "#mq-msg{font-size:.85rem;min-height:1px}",
    "#mq-x{position:absolute;top:14px;right:14px;background:rgba(255,255,255,.2);border:0;color:#fff;width:26px;height:26px;border-radius:50%;cursor:pointer;line-height:1}"
  ].join("");
  document.head.appendChild(css);

  var wrap = document.createElement("div");
  wrap.id = "mq-support";
  wrap.innerHTML =
    '<div id="mq-panel" role="dialog" aria-label="Support chat">' +
      '<button id="mq-x" aria-label="Close">×</button>' +
      '<div id="mq-h"><b>Need help?</b><p>Send us a message and we\'ll email you back.</p></div>' +
      '<div id="mq-b">' +
        '<div><label for="mq-name">Name</label><input id="mq-name" type="text" maxlength="60" placeholder="Your name"></div>' +
        '<div><label for="mq-email">Email</label><input id="mq-email" type="email" maxlength="120" placeholder="you@email.com"></div>' +
        '<div><label for="mq-text">Message</label><textarea id="mq-text" rows="3" maxlength="1000" placeholder="How can we help?"></textarea></div>' +
        '<button id="mq-send" type="button">Send message</button>' +
        '<div id="mq-msg"></div>' +
      '</div>' +
    '</div>' +
    '<button id="mq-fab" type="button" aria-label="Open support chat"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>Help</button>';
  document.body.appendChild(wrap);

  var panel = document.getElementById("mq-panel");
  function toggle(open){ panel.classList.toggle("open", open); }
  document.getElementById("mq-fab").onclick = function(){ toggle(!panel.classList.contains("open")); };
  document.getElementById("mq-x").onclick = function(){ toggle(false); };

  // Public API so other pages can open the ticket form pre-filled (e.g. "Buy more credits").
  // When lockEmail is true the email field is pre-set and made read-only (used when a signed-in
  // user raises a ticket, so the reply always goes to their account email).
  window.MentiqueSupport = {
    open: function (opts) {
      opts = opts || {};
      var nameEl = document.getElementById("mq-name");
      var emailEl = document.getElementById("mq-email");
      var textEl = document.getElementById("mq-text");
      var msgEl = document.getElementById("mq-msg");
      if (msgEl) { msgEl.textContent = ""; }
      if (typeof opts.name === "string") nameEl.value = opts.name;
      if (typeof opts.email === "string") emailEl.value = opts.email;
      if (typeof opts.message === "string") textEl.value = opts.message;
      if (opts.lockEmail) { emailEl.readOnly = true; emailEl.setAttribute("aria-readonly", "true"); emailEl.style.opacity = ".7"; emailEl.style.cursor = "not-allowed"; }
      else { emailEl.readOnly = false; emailEl.removeAttribute("aria-readonly"); emailEl.style.opacity = ""; emailEl.style.cursor = ""; }
      toggle(true);
      (textEl.value ? textEl : (nameEl.value ? textEl : nameEl)).focus();
    }
  };

  document.getElementById("mq-send").onclick = async function(){
    var name = document.getElementById("mq-name").value.trim();
    var email = document.getElementById("mq-email").value.trim();
    var text = document.getElementById("mq-text").value.trim();
    var msg = document.getElementById("mq-msg");
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { msg.style.color="#ff8aa0"; msg.textContent="Please enter a valid email."; return; }
    if (!text) { msg.style.color="#ff8aa0"; msg.textContent="Please type a message."; return; }
    var btn = this; btn.disabled = true; var lbl = btn.textContent; btn.textContent = "Sending…";
    try {
      var r = await fetch(API + "/ticket", { method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify({ name:name, email:email, message:text, page: location.href }) });
      var d = await r.json().catch(function(){return {};});
      if (!r.ok) throw new Error(d.error || "Couldn't send");
      msg.style.color="#5ee6b4"; msg.textContent="Sent! We'll email you back soon.";
      document.getElementById("mq-text").value="";
    } catch(e){ msg.style.color="#ff8aa0"; msg.textContent = e.message || "Couldn't send right now."; }
    finally { btn.disabled=false; btn.textContent=lbl; }
  };
})();
