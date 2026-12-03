/* GA4: log every outbound booking click so we can see which placement converts.
   Any <a data-klook="placement" data-klook-item="item"> is measured as a klook_click event. */
(function () {
  "use strict";
  document.addEventListener("click", function (e) {
    var el = e.target;
    while (el && el !== document) {
      if (el.tagName === "A" && el.hasAttribute("data-klook")) {
        if (typeof gtag === "function") {
          gtag("event", "klook_click", {
            placement: el.getAttribute("data-klook"),
            item: el.getAttribute("data-klook-item") || "",
            link_url: el.href,
            transport_type: "beacon"
          });
        }
        return;
      }
      el = el.parentNode;
    }
  }, true);
})();
