/* Cookie consent for Google Tag Manager (Québec Law 25).
   Nothing from Google loads until the visitor ticks the box and saves.
   The choice is remembered in this browser; "Cookie settings" in the footer reopens it. */
(function () {
  var GTM_ID = 'GTM-THXCVZ6L';
  var KEY = 'cs-analytics-consent';
  var loaded = false;

  function read() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function write(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }

  function loadTag() {
    if (loaded) return;
    loaded = true;
    window.gtag('consent', 'update', { analytics_storage: 'granted' });
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtm.js?id=' + GTM_ID;
    document.head.appendChild(s);
  }

  function clearGoogleCookies() {
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (/^(_ga|_gid|_gat)/.test(name)) {
        var host = location.hostname;
        ['', host, '.' + host, '.' + host.replace(/^www\./, '')].forEach(function (d) {
          document.cookie = name + '=; Max-Age=0; path=/' + (d ? '; domain=' + d : '');
        });
      }
    });
  }

  var css = '' +
    '.cs-banner{position:fixed;left:16px;right:16px;bottom:16px;z-index:100;max-width:520px;margin-left:auto;background:#fff;color:#000;border:1px solid #000;border-radius:18px;padding:20px 22px;box-shadow:0 10px 40px rgba(0,0,0,.12);font:14px/1.5 "Helvetica Neue",Helvetica,Arial,sans-serif}' +
    '.cs-banner h2{font-size:16px;font-weight:600;letter-spacing:-.01em;margin:0 0 6px}' +
    '.cs-banner p{margin:0 0 14px;color:#5f5f5f}.cs-banner p a{color:#000;text-underline-offset:3px}' +
    '.cs-banner label{display:flex;gap:10px;align-items:flex-start;margin-bottom:16px;cursor:pointer}' +
    '.cs-banner input{width:18px;height:18px;margin:1px 0 0;accent-color:#000;flex:none}' +
    '.cs-row{display:flex;flex-wrap:wrap;gap:10px}' +
    '.cs-row button{font-family:inherit;font-weight:600;font-size:13px;line-height:1;padding:12px 20px;border-radius:999px;cursor:pointer;border:1px solid #000}' +
    '.cs-save{background:#000;color:#fff}.cs-save:hover{background:#262626}' +
    '.cs-decline{background:#fff;color:#000}.cs-decline:hover{background:#f5f5f5}' +
    '.cs-link{background:none;border:0;padding:0;color:inherit;font:inherit;text-decoration:underline;text-underline-offset:3px;cursor:pointer}' +
    '@media print{.cs-banner,.cs-link{display:none!important}}';

  function addStyles() {
    if (document.getElementById('cs-style')) return;
    var st = document.createElement('style');
    st.id = 'cs-style';
    st.textContent = css;
    document.head.appendChild(st);
  }

  function close(banner) { if (banner && banner.parentNode) banner.parentNode.removeChild(banner); }

  function showBanner() {
    addStyles();
    if (document.querySelector('.cs-banner')) return;
    var wasGranted = read() === 'granted';
    var b = document.createElement('div');
    b.className = 'cs-banner';
    b.setAttribute('role', 'dialog');
    b.setAttribute('aria-labelledby', 'cs-title');
    b.innerHTML =
      '<h2 id="cs-title">Cookies on this site</h2>' +
      '<p>With your permission, Google Analytics counts visits so I can see which pages are useful. Nothing is collected unless you allow it, and you can change your mind any time from the footer. <a href="/privacy/">Privacy policy</a></p>' +
      '<label><input type="checkbox" id="cs-analytics"' + (wasGranted ? ' checked' : '') + '> <span>Allow analytics cookies (Google)</span></label>' +
      '<div class="cs-row"><button type="button" class="cs-save">Save my choice</button><button type="button" class="cs-decline">Decline</button></div>';
    document.body.appendChild(b);

    b.querySelector('.cs-save').addEventListener('click', function () {
      decide(b.querySelector('#cs-analytics').checked ? 'granted' : 'denied', b);
    });
    b.querySelector('.cs-decline').addEventListener('click', function () { decide('denied', b); });
  }

  function decide(choice, banner) {
    var before = read();
    write(choice);
    close(banner);
    if (choice === 'granted') {
      loadTag();
    } else {
      window.gtag('consent', 'update', { analytics_storage: 'denied' });
      clearGoogleCookies();
      // Google's script can't be unloaded from a page that already ran it, so reload once.
      if (before === 'granted' || loaded) location.reload();
    }
  }

  function addFooterLink() {
    var spot = document.querySelector('footer .fbtns') || document.querySelector('footer .row') || document.querySelector('footer .wrap') || document.querySelector('footer');
    if (!spot || spot.querySelector('.cs-link')) return;
    addStyles();
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'cs-link';
    btn.textContent = 'Cookie settings';
    btn.addEventListener('click', showBanner);
    spot.appendChild(btn);
  }

  function init() {
    var choice = read();
    if (choice === 'granted') loadTag();
    else if (choice !== 'denied') showBanner();
    addFooterLink();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
