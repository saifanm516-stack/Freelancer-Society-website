// Happy New Year 2027 থিম: ১ ডিসেম্বর ২০২৬ থেকে চালু, ১ ফেব্রুয়ারি ২০২৭ শুরু হলেই বন্ধ
(function () {
  var START = new Date(2026, 11, 1);   // মাস ০ থেকে গোনা হয়: 11 = ডিসেম্বর
  var END = new Date(2027, 1, 1);      // 1 = ফেব্রুয়ারি
  var now = new Date();
  if (now < START || now >= END) return;

  var me = document.currentScript;
  var link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = new URL("newyear-2027.css", (me && me.src) || document.baseURI).href;   // CSS ফাইলটা JS-এর পাশেই থাকবে

  // লোডিং স্ক্রিন চলার সময়েই থিমের ছবিগুলো তৈরি করে রাখা, যাতে পরে না আটকায়
  var keep = [];
  function warm(rules) {
    Array.prototype.forEach.call(rules, function (r) {
      if (r.style) {
        var found = (r.style.backgroundImage || "").match(/data:image\/svg\+xml,[^"]+/g) || [];
        found.forEach(function (src) {
          var img = new Image();
          img.src = src;
          if (img.decode) img.decode().catch(function () {});
          keep.push(img);
        });
      }
      if (r.cssRules) warm(r.cssRules);
    });
  }
  link.onload = function () {
    try { warm(link.sheet.cssRules); } catch (e) { /* কম্পিউটার থেকে সরাসরি খুললে এটা বাদ যায় */ }
  };

  if (!window.NY_CSS_INLINE) document.head.appendChild(link);
  // নিউ ইয়ার গিফট: ভিজিটর নিজের মতো কার্ড বানিয়ে ডাউনলোড করবে
  function gift() {
    var btn = document.createElement("button");
    btn.type = "button";
    btn.className = "ny-gift";
    btn.textContent = "🎁 New Year gift";

    var box = document.createElement("dialog");
    box.className = "ny-box";
    box.innerHTML =
      '<h3>Your New Year card</h3><canvas width="1080" height="1350"></canvas>' +
      '<label>Name<input data-k="name" maxlength="28" placeholder="Your name"></label>' +
      '<label>Wish<input data-k="wish" maxlength="70" value="Wishing you a year of great ideas!"></label>' +
      '<label>Colour<select data-k="color"><option value="#0a22d6">Society blue</option><option value="#4b137a">Midnight purple</option><option value="#06604a">Emerald</option></select></label>' +
      '<div class="ny-row"><button type="button" class="ny-save">Download card</button><button type="button" class="ny-close">Close</button></div>';

    var cv = box.querySelector("canvas");
    var c = cv.getContext("2d");
    function val(k) { return box.querySelector('[data-k="' + k + '"]').value.trim(); }

    function text(str, y, size, color, weight) {
      c.fillStyle = color;
      do { c.font = weight + " " + size + 'px "Plus Jakarta Sans", Arial, sans-serif'; size -= 2; }
      while (c.measureText(str).width > 940 && size > 20);
      c.fillText(str, 540, y);
    }

    function draw() {
      var g = c.createLinearGradient(0, 0, 0, 1350);
      g.addColorStop(0, val("color"));
      g.addColorStop(1, "#020620");
      c.fillStyle = g;
      c.fillRect(0, 0, 1080, 1350);
      // আতশবাজি
      [[230, 260, 150, "#ffd166"], [850, 340, 120, "#7fd4ff"], [830, 1090, 90, "#ff8fa3"]].forEach(function (f) {
        c.strokeStyle = f[3];
        c.lineWidth = 4;
        c.lineCap = "round";
        for (var i = 0; i < 28; i++) {
          var a = i / 28 * Math.PI * 2, r = f[2] * (i % 2 ? 1 : .75);
          c.beginPath();
          c.moveTo(f[0] + Math.cos(a) * r * .35, f[1] + Math.sin(a) * r * .35);
          c.lineTo(f[0] + Math.cos(a) * r, f[1] + Math.sin(a) * r);
          c.stroke();
        }
      });
      c.strokeStyle = "#ffc83d";
      c.lineWidth = 6;
      c.strokeRect(40, 40, 1000, 1270);
      c.textAlign = "center";
      text("Happy New Year", 560, 92, "#fff", 700);
      text("2027", 790, 250, "#ffc83d", 800);
      text(val("name") ? "Dear " + val("name") + "," : "Dear friend,", 920, 56, "#fff", 700);
      text(val("wish"), 1010, 44, "#dbe4ff", 500);
      text("Freelancer Society", 1210, 46, "#fff", 800);
      text("Think. Create. Evolve.", 1262, 30, "#aebfff", 500);
    }

    box.addEventListener("input", draw);
    btn.onclick = function () { box.showModal(); draw(); };
    box.querySelector(".ny-close").onclick = function () { box.close(); };
    box.querySelector(".ny-save").onclick = function () {
      cv.toBlob(function (blob) {
        var name = "new-year-2027-card.png";
        function direct() {
          var a = document.createElement("a");
          a.href = URL.createObjectURL(blob);
          a.download = name;
          box.appendChild(a);
          a.click();
          a.remove();
        }
        if (window.claude && window.claude.use) {
          window.claude.use("downloads").then(function (d) {
            if (d) d.save({ filename: name, data: blob }).catch(function () {});
            else direct();
          });
        } else direct();
      });
    };
    document.body.appendChild(btn);
    document.body.appendChild(box);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", gift);
  else gift();
})();
