/* Short-link router (Brian, Dec 13 2026). Google shows a Google sign-in page for portal links that
   have a path (/exec/clock, /exec/qr/...), so short links come here first and are sent on as
   ?go= / ?qra= links, which open with no Google sign-in.
   salescenterportal.com/<path>  ->  login.salescenterportal.com/go/<path>  ->  portal */
(function () {
  var EXEC = "https://script.google.com/macros/s/AKfycbxqMn8omq30M5JXTsOBAiLntA3wLpknYdorZ7QzmQW3FybWPQpeExfrDxwspv1cbx4IbQ/exec";
  var p = String(location.pathname || "").replace(/^\/+/, "").replace(/^go(\/|$)/i, "").replace(/\/+$/, "").toLowerCase();
  var m, to = EXEC;
  if (/^(clock|timeclock|time-clock)$/.test(p)) to = EXEC + "?go=clock";
  else if (/^(ov|variance|ordervariance|order-variance)$/.test(p)) to = EXEC + "?go=itemvariance";
  else if ((m = /^qr\/([a-f0-9]{32})$/.exec(p))) to = EXEC + "?qra=" + m[1];
  window.SCP_GO_TO = to;
  if (!window.SCP_GO_TEST) location.replace(to);
})();
