/* Incheon Airport → Seoul fare & time finder.
   Fares verified late November 2026 against the AREX fare table, airport-limousine
   route pages and the Seoul taxi tariff. Times are door-to-door typical ranges. */

(function () {
  "use strict";

  var T2_EXTRA_MIN = 7; // second terminal adds a stop, not extra fare on rail

  var PLACES = {
    myeongdong: {
      label: "Myeongdong",
      sub: "Jung-gu · central Seoul",
      pick: "Two or more of you with luggage: the 6015 limousine stops within a block of most Myeongdong hotels for ₩17,000 each. Solo with a small bag: all-stop AREX plus one transfer saves about ₩10,700.",
      options: [
        {
          name: "AREX Express", tag: "fastest rail",
          price: [14550, 14550], unit: "each",
          time: [55, 65],
          meta: "₩13,000 non-stop to Seoul Station (43 min) + ₩1,550 Line 4 to Myeongdong",
          note: "Reserved seat and free Wi-Fi, but you buy a separate ticket and still make one transfer."
        },
        {
          name: "AREX All-stop", tag: "best value",
          price: [6300, 6900], unit: "each",
          time: [70, 80],
          meta: "₩4,750 from T1 / ₩5,350 from T2 to Seoul Station + ₩1,550 Line 4",
          note: "Trains every ~8 min. Crowded with luggage 07:30–09:30 and 18:00–19:30."
        },
        {
          name: "Airport limousine 6015", tag: "least walking",
          price: [17000, 17000], unit: "each",
          time: [60, 75],
          meta: "Route 6015 (Myeongdong) or 6001 (Seoul Station–Myeongdong–Dongdaemun)",
          note: "Cash, T-money or a Korean postpaid card at the counter; foreign credit cards often fail."
        },
        {
          name: "Taxi / Uber", tag: "door to door",
          price: [65000, 75000], unit: "car",
          time: [60, 70],
          meta: "Metered midsize cab, tolls extra (Yeongjong Bridge ₩3,200 / Incheon Bridge ₩2,000)",
          note: "Fixed-price international taxi to Jung-gu is ₩85,000 all-in; Uber (UT) charges your saved card."
        }
      ]
    },

    hongdae: {
      label: "Hongdae",
      sub: "Mapo-gu · west Seoul",
      pick: "Hongdae is the one place where the cheap option is also the fast one: all-stop AREX runs straight there in about 47 minutes for ₩4,650. Take a cab only if you land after 23:30.",
      options: [
        {
          name: "AREX Express", tag: "not for Hongdae",
          price: [0, 0], unit: "na",
          time: [0, 0],
          meta: "Skips Hongdae entirely — you would ride past it to Seoul Station and come back",
          note: "Use the all-stop train instead; it stops at Hongdae on the way."
        },
        {
          name: "AREX All-stop", tag: "best value",
          price: [4650, 5250], unit: "each",
          time: [50, 60],
          meta: "Direct to Hongik Univ. Station, no transfer; ₩4,650 from T1 / ₩5,250 from T2",
          note: "Exit 4 or 9 puts you in the middle of the shopping streets."
        },
        {
          name: "Airport limousine 6002", tag: "no stairs",
          price: [17000, 17000], unit: "each",
          time: [55, 70],
          meta: "Route 6002 via Hapjeong and Hongik Univ.; departs T1 stop 5B-3",
          note: "Worth it with big cases and a hotel more than 10 minutes' walk from the station."
        },
        {
          name: "Taxi / Uber", tag: "easiest late night",
          price: [55000, 65000], unit: "car",
          time: [45, 55],
          meta: "Metered midsize cab, tolls extra; the shortest ride of the four districts",
          note: "Fixed-price international taxi to Mapo-gu is ₩75,000 including tolls."
        }
      ]
    },

    gangnam: {
      label: "Gangnam",
      sub: "Gangnam-gu · south of the river",
      pick: "Gangnam is far from both rail lines' best stops. With two people the 6703 limousine is the sane choice; alone, take all-stop AREX to Gimpo Airport and the Line 9 express.",
      options: [
        {
          name: "AREX Express", tag: "",
          price: [14550, 14550], unit: "each",
          time: [80, 95],
          meta: "₩13,000 to Seoul Station, then Line 4 → Line 2 (or Line 9) south",
          note: "You cross the city twice. Rarely the fastest way to Gangnam."
        },
        {
          name: "AREX + Line 9 express", tag: "best value",
          price: [5900, 6600], unit: "each",
          time: [70, 85],
          meta: "All-stop to Gimpo Airport (₩4,350) then Line 9 express to Sinnonhyeon",
          note: "Line 9 express trains skip every other stop; check the platform sign before boarding."
        },
        {
          name: "Airport limousine 6703", tag: "no transfers",
          price: [18000, 18000], unit: "each",
          time: [70, 85],
          meta: "K-Limousine 6703 via Gangnam Station, Sinnonhyeon, COEX",
          note: "Separate company from the 6000-series routes — buy at the K-Limousine desk."
        },
        {
          name: "Taxi / Uber", tag: "best for 3–4",
          price: [75000, 90000], unit: "car",
          time: [70, 90],
          meta: "Metered midsize cab, tolls extra; 90+ min in evening traffic",
          note: "Fixed-price international taxi to Gangnam-gu is ₩90,000 all-in."
        }
      ]
    },

    seongsu: {
      label: "Seongsu",
      sub: "Seongdong-gu · east Seoul",
      pick: "No limousine goes to Seongsu. A taxi is the only door-to-door option under ₩100,000; otherwise ride the all-stop AREX to Seoul Station and take Line 1 → Line 2.",
      options: [
        {
          name: "AREX Express", tag: "",
          price: [14550, 14550], unit: "each",
          time: [65, 75],
          meta: "₩13,000 to Seoul Station, then Line 1 → Line 2 to Seongsu",
          note: "Two transfers with luggage; the express ticket is not transferable."
        },
        {
          name: "AREX All-stop", tag: "best value",
          price: [6300, 6900], unit: "each",
          time: [75, 85],
          meta: "₩4,750 to Seoul Station + subway to Seongsu (~₩1,550)",
          note: "Slightly slower than the express and about half the price."
        },
        {
          name: "Limousine + taxi", tag: "no direct bus",
          price: [17000, 17000], unit: "each",
          time: [75, 95],
          meta: "6002 to Hapjeong, or 6001 to Dongdaemun, then a short cab or Line 2",
          note: "Only worth it if you would rather sit than haul cases through a station."
        },
        {
          name: "Taxi / Uber", tag: "simplest",
          price: [65000, 80000], unit: "car",
          time: [55, 70],
          meta: "Metered midsize cab, tolls extra",
          note: "Seongdong-gu is the D zone for fixed-price taxis: ₩90,000 including tolls."
        }
      ]
    }
  };

  var state = { place: "myeongdong", terminal: "t1", pax: 1 };

  function won(n) { return "₩" + n.toLocaleString("en-US"); }

  function priceText(o) {
    if (o.unit === "na") return "—";
    var lo = o.price[0], hi = o.price[1];
    if (o.unit === "car") {
      if (state.pax === 1) return lo === hi ? won(lo) : won(lo) + "–" + won(hi).slice(1);
      var plo = Math.round(lo / state.pax / 500) * 500;
      var phi = Math.round(hi / state.pax / 500) * 500;
      return (lo === hi ? won(lo) : won(lo) + "–" + won(hi).slice(1)) +
        " <span style='color:#9fb0c6;font-size:.78em'>(" + won(plo) + "–" + won(phi).slice(1) + " each)</span>";
    }
    var total = lo * state.pax;
    var totalHi = hi * state.pax;
    var base = lo === hi ? won(lo) : won(lo) + "–" + won(hi).slice(1);
    if (state.pax > 1) base += " <span style='color:#9fb0c6;font-size:.78em'>(" +
      (total === totalHi ? won(total) : won(total) + "–" + won(totalHi).slice(1)) + " total)</span>";
    return base;
  }

  function timeText(o) {
    if (o.unit === "na") return "no stop";
    var add = state.terminal === "t2" ? T2_EXTRA_MIN : 0;
    return "~" + (o.time[0] + add) + "–" + (o.time[1] + add) + " min";
  }

  function render() {
    var dst = PLACES[state.place];
    var host = document.getElementById("finder-results");
    if (!host) return;
    host.innerHTML = dst.options.map(function (o) {
      var best = o.tag === "best value" || (state.place === "hongdae" && o.tag === "easiest late night");
      return '<div class="row' + (best ? " best" : "") + '">' +
        '<div class="row-name">' + o.name +
        (o.tag ? ' <span class="tag">' + o.tag + "</span>" : "") + "</div>" +
        '<div class="row-price">' + priceText(o) + "</div>" +
        '<div class="row-meta"><b>' + timeText(o) + "</b> · " + o.meta +
        '<br><span style="color:#8ea0b8">' + o.note + "</span></div>" +
        "</div>";
    }).join("");
    var pick = document.getElementById("finder-pick");
    if (pick) pick.textContent = dst.pick;
  }

  function bindChips() {
    var chips = document.querySelectorAll("#finder .chip");
    Array.prototype.forEach.call(chips, function (btn) {
      btn.addEventListener("click", function () {
        var group = btn.getAttribute("data-group");
        Array.prototype.forEach.call(
          document.querySelectorAll('#finder .chip[data-group="' + group + '"]'),
          function (b) { b.setAttribute("aria-pressed", "false"); }
        );
        btn.setAttribute("aria-pressed", "true");
        state[group] = btn.getAttribute("data-value");
        render();
      });
    });
  }

  function bindPax() {
    var out = document.getElementById("pax-count");
    document.getElementById("pax-plus").addEventListener("click", function () {
      state.pax = Math.min(4, state.pax + 1);
      out.textContent = state.pax + (state.pax === 1 ? " traveller" : " travellers");
      render();
    });
    document.getElementById("pax-minus").addEventListener("click", function () {
      state.pax = Math.max(1, state.pax - 1);
      out.textContent = state.pax + (state.pax === 1 ? " traveller" : " travellers");
      render();
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    bindChips();
    bindPax();
    render();
  });
})();
