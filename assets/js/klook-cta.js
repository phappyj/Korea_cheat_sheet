/* GA4: log every outbound booking click so we can see which placement converts.
   Any <a data-klook="placement" data-klook-item="item">            -> klook_click
   Any <a data-affiliate="placement" data-affiliate-item="item">    -> affiliate_click
      (optional data-affiliate-partner="airalo" names the network brand) */
(function () {
  "use strict";

  function send(name, params) {
    if (typeof gtag === "function") gtag("event", name, params);
  }

  document.addEventListener("click", function (e) {
    var el = e.target;
    while (el && el !== document) {
      if (el.tagName === "A") {
        if (el.hasAttribute("data-klook")) {
          send("klook_click", {
            placement: el.getAttribute("data-klook"),
            item: el.getAttribute("data-klook-item") || "",
            link_url: el.href,
            transport_type: "beacon"
          });
          return;
        }
        if (el.hasAttribute("data-affiliate")) {
          send("affiliate_click", {
            placement: el.getAttribute("data-affiliate"),
            item: el.getAttribute("data-affiliate-item") || "",
            partner: el.getAttribute("data-affiliate-partner") || "",
            link_url: el.href,
            transport_type: "beacon"
          });
          return;
        }
      }
      el = el.parentNode;
    }
  }, true);
})();
