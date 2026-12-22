// সব পাসওয়ার্ড বক্সে "দেখান/লুকান" চোখের বোতাম যোগ করে
(function () {
  var css = '.pwwrap{position:relative;display:block;width:100%}'
    + '.pwwrap>input{width:100%;padding-right:92px!important}'
    + '.pweye{position:absolute;right:6px;top:50%;transform:translateY(-50%);height:42px;padding:0 8px;gap:4px;font:600 13px/1 inherit;font-family:inherit;display:flex;align-items:center;justify-content:center;'
    + 'background:none;border:0;margin:0;cursor:pointer;color:#4b4f8a;border-radius:8px;box-shadow:none}'
    + '.pweye:focus-visible{outline:2px solid #6a5af0}.pweye svg{width:20px;height:20px;pointer-events:none}.pweye span{pointer-events:none}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  var ON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z"/><circle cx="12" cy="12" r="3"/></svg>';
  var OFF = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.9 10.9 0 0112 20C5 20 1 12 1 12a18.5 18.5 0 015.06-5.94M9.9 4.24A10.9 10.9 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19M14.12 14.12a3 3 0 11-4.24-4.24M1 1l22 22"/></svg>';
  function add(inp) {
    if (inp.getAttribute('data-eye')) return;
    inp.setAttribute('data-eye', '1');
    var w = document.createElement('span'); w.className = 'pwwrap';
    inp.parentNode.insertBefore(w, inp); w.appendChild(inp);
    var b = document.createElement('button'); b.type = 'button'; b.className = 'pweye';
    b.setAttribute('aria-label', 'পাসওয়ার্ড দেখান'); b.innerHTML = ON + '<span>দেখান</span>';
    b.addEventListener('click', function () {
      var show = inp.type === 'password';
      inp.type = show ? 'text' : 'password';
      b.innerHTML = (show ? OFF : ON) + '<span>' + (show ? 'লুকান' : 'দেখান') + '</span>';
      b.setAttribute('aria-label', show ? 'পাসওয়ার্ড লুকান' : 'পাসওয়ার্ড দেখান');
      try { inp.focus(); } catch (e) {}
    });
    w.appendChild(b);
  }
  function scan() { [].forEach.call(document.querySelectorAll('input[type=password]'), add); }
  scan();
  new MutationObserver(scan).observe(document.documentElement, { childList: true, subtree: true });
})();
