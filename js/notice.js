/* ============================================================
   ONLINE-ONLY NOTICE - a bar across the top of every page.
   - Sunday, Dec 27, 2026 is online only (9 & 11 AM on YouTube).
   - Says "this Sunday" until Sunday, then "today".
   - Takes itself down at midnight Eastern after the service
     (Monday, Dec 28), so nothing needs deleting.
   Each page loads this file right before its <nav>, so the bar
   is there from the first paint and nothing jumps.
   Test: add ?notice=on to any page.
   ============================================================ */
/* CHRISTMAS IS OVER from Monday, Dec 28, 2026 (midnight Eastern):
   adds class "xmas-over" to <html>, which hides the red Christmas
   link in the nav (css/style.css, CHRISTMAS). Test: ?xmas=over */
(function () {
  try {
    if (Date.now() >= Date.parse("2026-12-28T00:00:00-05:00") || /[?&]xmas=over\b/.test(location.search))
      document.documentElement.classList.add("xmas-over");
  } catch (e) {}
})();

(function () {
  "use strict";
  var DAY = Date.parse("2026-12-27T00:00:00-05:00");
  var OVER = Date.parse("2026-12-28T00:00:00-05:00");
  var now = Date.now();
  var forced = /[?&]notice=on\b/.test(location.search);
  if (!forced && now >= OVER) return;

  var when = now >= DAY && now < OVER ? "today" : "this Sunday";
  var bar = document.createElement("div");
  bar.className = "notice";
  bar.setAttribute("role", "region");
  bar.setAttribute("aria-label", "Service update");
  bar.innerHTML =
    '<div class="notice-in">' +
      '<span class="notice-dot" aria-hidden="true"></span>' +
      '<p class="notice-txt"><b>Church is online only ' + when + ', Dec 27.</b> ' +
      '<span>Join us at 9 or 11 AM on YouTube. We&rsquo;re back in the building Sunday, Jan 3.</span></p>' +
      '<a class="notice-go" href="https://www.youtube.com/@MovementChurchCanada/streams">Watch online <span aria-hidden="true">&#8599;</span></a>' +
    "</div>";

  var s = document.currentScript;
  if (s && s.parentNode) s.parentNode.insertBefore(bar, s);
  else document.body.insertBefore(bar, document.body.firstChild);
})();
