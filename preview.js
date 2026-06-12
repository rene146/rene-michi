(() => {
  const PW = 'ReMi2026bf';
  const KEY = 'rm_auth';
  if (sessionStorage.getItem(KEY) === '1') return;
  function init() {
  const m = document.createElement('div');
  m.style.cssText = 'position:fixed;inset:0;background:#0F172A;display:flex;align-items:center;justify-content:center;z-index:99999;font-family:Inter,sans-serif';
  m.innerHTML = `<div style="background:#1E293B;border:1px solid rgba(255,255,255,.08);padding:40px;width:320px;text-align:center">
    <div style="font:700 16px/1 Inter,sans-serif;color:#fff;margin-bottom:6px">René Michi</div>
    <div style="font:300 12px/1 Inter,sans-serif;color:rgba(255,255,255,.35);margin-bottom:28px">Vorschau — geschützter Bereich</div>
    <input id="rm_pw" type="password" placeholder="Passwort" style="width:100%;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);padding:11px 14px;font:14px Inter,sans-serif;color:#fff;outline:none;margin-bottom:12px">
    <button onclick="rmCheck()" style="width:100%;background:#14B8A6;color:#fff;border:none;padding:12px;font:500 13px Inter,sans-serif;cursor:pointer">Öffnen</button>
    <div id="rm_err" style="font:12px Inter,sans-serif;color:#F43F5E;margin-top:10px;display:none">Falsches Passwort</div>
  </div>`;
  document.head.insertAdjacentHTML('beforeend', '<meta name="robots" content="noindex,nofollow">');
  document.body.appendChild(m);
  document.getElementById('rm_pw').addEventListener('keydown', e => { if (e.key === 'Enter') rmCheck(); });
  window.rmCheck = () => {
    const v = document.getElementById('rm_pw').value;
    if (v === PW) { sessionStorage.setItem(KEY, '1'); m.remove(); }
    else { document.getElementById('rm_err').style.display = 'block'; document.getElementById('rm_pw').value = ''; }
  };
  }
  if (document.body) { init(); }
  else { document.addEventListener('DOMContentLoaded', init); }
})();
