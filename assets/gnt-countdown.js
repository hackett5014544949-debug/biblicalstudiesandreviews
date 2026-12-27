/* Countdown to the next hardbound Greek New Testament sale.
   Used by /links/ and /hardbound-gnt.html. Change the settings here and both pages follow. */
(function () {
  var OPENS = "2027-01-07T08:00:00-06:00"; // Central time
  var CENTRAL_LABEL = "8:00 AM Central";
  var ORDER_URL = ""; // checkout link: when set, an order button replaces the timer once the sale opens
  var DAY = 86400000;
  var opens = Date.parse(OPENS);

  var css = document.createElement("style");
  css.textContent =
    ".gnt-count{background:#0d1114;border:1px solid #2a3238;border-top:5px solid #20a9ed;border-radius:6px;padding:24px 26px;margin:28px 0 0;max-width:600px;color:#fff;font-family:Arial,Helvetica,sans-serif}" +
    ".gnt-count p{margin:0;color:#d8dde1;font-size:16px;line-height:1.5;max-width:none}" +
    ".gnt-count .gc-title{color:#fff;font-size:21px;font-weight:800;letter-spacing:-.02em;line-height:1.3}" +
    ".gnt-count .gc-units{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:16px 0 14px}" +
    ".gnt-count .gc-unit{background:#050505;border:1px solid #2a3238;border-radius:6px;text-align:center;padding:12px 4px 10px}" +
    ".gnt-count .gc-unit b{display:block;font-size:clamp(30px,8vw,46px);font-weight:900;line-height:1;letter-spacing:-.04em;font-variant-numeric:tabular-nums;color:#20a9ed}" +
    ".gnt-count .gc-unit span{display:block;margin-top:7px;font-size:13px;color:#aebac4}" +
    ".gnt-count .gc-order{display:inline-block;margin-top:14px;background:#20a9ed;color:#071119;font-weight:700;font-size:17px;text-decoration:none;border-radius:6px;padding:13px 24px}" +
    ".gnt-count[hidden]{display:none}";
  document.head.appendChild(css);

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }

  var boxes = Array.prototype.map.call(document.querySelectorAll(".gnt-count"), function (box) {
    return { box: box, state: "", nums: [] };
  });

  function build(b, state) {
    b.state = state;
    b.nums = [];
    b.box.hidden = state === "past";
    b.box.textContent = "";
    if (state === "before") {
      b.box.appendChild(el("p", "gc-title", "The last batch goes on sale Thursday, January 7"));
      var units = el("div", "gc-units");
      units.setAttribute("role", "timer");
      ["days", "hours", "minutes", "seconds"].forEach(function (name) {
        var u = el("div", "gc-unit"), num = el("b");
        u.appendChild(num);
        u.appendChild(el("span", "", name));
        units.appendChild(u);
        b.nums.push(num);
      });
      b.box.appendChild(units);
      var local = new Date(opens).toLocaleString("en-US", { weekday: "long", hour: "numeric", minute: "2-digit" });
      var central = new Date(opens).toLocaleString("en-US", { weekday: "long", hour: "numeric", minute: "2-digit", timeZone: "America/Chicago" });
      b.box.appendChild(el("p", "", "Opens at " + CENTRAL_LABEL + (local === central ? "." : ", which is " + local + " where you are.")));
    } else if (state === "open") {
      b.box.appendChild(el("p", "gc-title", ORDER_URL ? "The last batch is on sale now" : "Today is the day"));
      if (ORDER_URL) {
        var a = el("a", "gc-order", "Order your copy \u2192");
        a.href = ORDER_URL;
        b.box.appendChild(a);
      } else {
        b.box.appendChild(el("p", "", "I\u2019m emailing the waitlist with how to order. If you haven\u2019t joined it yet, add your email on this page."));
      }
    }
  }

  function tick() {
    var left = opens - Date.now();
    var state = left > 0 ? "before" : (ORDER_URL || left > -DAY) ? "open" : "past";
    document.querySelectorAll("[data-gnt-before]").forEach(function (n) { n.hidden = left <= 0; });
    document.querySelectorAll("[data-gnt-after]").forEach(function (n) { n.hidden = left > 0; });
    boxes.forEach(function (b) {
      if (b.state !== state) build(b, state);
      if (state !== "before") return;
      var s = Math.ceil(left / 1000);
      [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60].forEach(function (v, i) {
        b.nums[i].textContent = i ? String(v).padStart(2, "0") : v;
      });
    });
  }
  tick();
  setInterval(tick, 1000);
})();
