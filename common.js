// Every page exists once per language (index.html, index-es.html, ...).
// The language a visitor picks is remembered for the next time they open the home page.
(function () {
    function get(s, k) { try { return window[s].getItem(k); } catch (e) { return null; } }
    function set(s, k, v) { try { window[s].setItem(k, v); } catch (e) {} }

    var popup = document.getElementById('pool-popup');
    var active = document.querySelector('header .lang-option.active');
    var here = active ? active.getAttribute('data-setlang') : 'en';
    var saved = get('localStorage', 'doa-lang');
    if (saved === 'jp') saved = 'ja';

    var inside = document.referrer.indexOf(location.origin + '/') === 0;
    if (popup && here === 'en' && saved && saved !== 'en' && !inside) {
        var link = document.querySelector('header .lang-option[data-setlang="' + saved + '"]');
        if (link) { location.replace(link.getAttribute('href')); return; }
    }

    document.querySelectorAll('.lang-option').forEach(function (a) {
        a.addEventListener('click', function () {
            set('localStorage', 'doa-lang', a.getAttribute('data-setlang'));
            // Changing language from the page itself does not reopen the popup.
            if (popup && !a.closest('#pool-popup')) set('sessionStorage', 'doa-skip-popup', '1');
        });
    });

    // Language menu: closes with a click outside or with Escape.
    var menus = document.querySelectorAll('.lang-menu');
    document.addEventListener('click', function (ev) {
        menus.forEach(function (m) { if (!m.contains(ev.target)) m.open = false; });
    });
    document.addEventListener('keydown', function (ev) {
        if (ev.key === 'Escape') menus.forEach(function (m) { if (m.open) { m.open = false; m.querySelector('summary').focus(); } });
    });

    window.closePoolPopup = function () {
        if (!popup) return;
        popup.style.opacity = '0';
        document.body.style.overflow = '';
        setTimeout(function () { popup.style.display = 'none'; }, 500);
    };

    // The popup opens every time a visitor enters the home page.
    if (!popup) return;
    if (get('sessionStorage', 'doa-skip-popup')) {
        try { sessionStorage.removeItem('doa-skip-popup'); } catch (e) {}
        return;
    }
    popup.style.display = 'block';
    document.body.style.overflow = 'hidden';
    setTimeout(function () { popup.style.opacity = '1'; }, 10);
})();
