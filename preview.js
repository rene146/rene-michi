(() => {
  const PW = 'ReMi2026bf';
  const KEY = 'rm_auth';
  if (sessionStorage.getItem(KEY) === '1') return;
  function init() {
    const m = document.createElement('div');
    m.style.cssText = 'position:fixed;inset:0;background:#1C1917;display:flex;align-items:center;justify-content:center;z-index:99999;font-family:Inter,sans-serif';
    m.innerHTML = `<div style="background:#2D2825;border:1px solid rgba(250,248,244,.10);padding:40px;width:320px;border-radius:16px;text-align:center">
      <div style="font:700 16px/1 Inter,sans-serif;color:#FAF8F4;margin-bottom:6px">René &amp; Michi</div>
      <div style="font:300 12px/1 Inter,sans-serif;color:rgba(250,248,244,.35);margin-bottom:28px">Vorschau — geschützter Bereich</div>
      <input id="rm_pw" type="password" placeholder="Passwort" style="width:100%;background:rgba(250,248,244,.06);border:1px solid rgba(250,248,244,.14);padding:11px 14px;border-radius:8px;font:14px Inter,sans-serif;color:#FAF8F4;outline:none;margin-bottom:12px">
      <button onclick="rmCheck()" style="width:100%;background:#B8895A;color:#fff;border:none;padding:12px;border-radius:8px;font:600 13px Inter,sans-serif;cursor:pointer;transition:background .2s">Öffnen</button>
      <div id="rm_err" style="font:12px Inter,sans-serif;color:#D97557;margin-top:10px;display:none">Falsches Passwort</div>
    </div>`;
    document.head.insertAdjacentHTML('beforeend', '<meta name="robots" content="noindex,nofollow">');
    document.body.appendChild(m);
    const inp = document.getElementById('rm_pw');
    const btn = m.querySelector('button');
    btn.addEventListener('mouseover', () => btn.style.background = '#9A7248');
    btn.addEventListener('mouseout', () => btn.style.background = '#B8895A');
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') rmCheck(); });
    window.rmCheck = () => {
      const v = inp.value;
      if (v === PW) { sessionStorage.setItem(KEY, '1'); m.remove(); }
      else { document.getElementById('rm_err').style.display = 'block'; inp.value = ''; inp.focus(); }
    };
  }
  if (document.body) { init(); }
  else { document.addEventListener('DOMContentLoaded', init); }
})();
