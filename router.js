/* Short-link router (Brian, Dec 13 2026). Google shows a Google sign-in page for portal links that
   have a path (/exec/clock), so short links come here first and are sent on as
   ?go= links, which open with no Google sign-in. (QR sign-in removed Dec 13 2026.)
   salescenterportal.com/<path>  ->  login.salescenterportal.com/go/<path>  ->  portal */
(function () {
  var EXEC = "https://script.google.com/macros/s/AKfycbxqMn8omq30M5JXTsOBAiLntA3wLpknYdorZ7QzmQW3FybWPQpeExfrDxwspv1cbx4IbQ/exec";
  /* Work shoes (Dec 17 2026): SR Max store for Bimbo South Business Unit. Not a portal link. */
  var SHOES = "https://www.srmax.com/bimbosebu/storelogin";
  var p = String(location.pathname || "").replace(/^\/+/, "").replace(/^go(\/|$)/i, "").replace(/\/+$/, "").toLowerCase();
  var to = EXEC + (p === "" ? String(location.search || "") : ""); /* keep ?sq= / ?kp= style links on the plain domain */
  if (/^(clock|timeclock|time-clock)$/.test(p)) to = EXEC + "?go=clock";
  else if (/^(ov|variance|ordervariance|order-variance)$/.test(p)) to = EXEC + "?go=itemvariance";
  else if (/^(merch|merchandising|shippers|shipper|displays|display)$/.test(p)) { /* Merchandising: enter shippers and displays (v1516) */
    to = EXEC + "?go=merch";
    try { localStorage.setItem("scpGoMerch", String(Date.now())); } catch (e) {} /* so Face ID sign-in comes back to it */
  }
  else if (/^(shoes|shoe|srmax|sr-max|zapatos)$/.test(p)) to = SHOES;
  else if (/^(alert|alerta)$/.test(p)) to = location.origin + "/alert/"; /* emergency alert page (v1513) */
  window.SCP_GO_TO = to;
  if (!window.SCP_GO_TEST) location.replace(to);
})();
