/// ==UserScript==
// @name       GP.se posts in new tab
// @namespace  https://www.bitshark.se
// @version    0.9
// @description  Makes all links open in a new tab, except links to the main page
// @match      https://www.gp.se/*
// @grant none
// @copyright  2024+ Jan Karjalainen
// ==/UserScript==

document.addEventListener('click', function(e) {
    var anchor = e.target.closest('a');
    if (anchor && anchor.href) {
        try {
            var url = new URL(anchor.href, window.location.origin);
            var isMainPage = (url.hostname === 'www.gp.se' || url.hostname === 'gp.se') &&
                url.pathname === '/' &&
                !url.search;
            if (isMainPage) {
                anchor.removeAttribute('target');
            } else {
                anchor.target = '_blank';
            }
        } catch (err) {
            anchor.target = '_blank';
        }
    }
}, true);
