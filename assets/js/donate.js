/* Donate modal.
   Behaviour copied from the old donate page: each method has a real deep
   link that hands off to the matching app, and the UPI amount is whatever
   the person types - never prefilled, never random.
   QR encoding: qrcode-generator 2.0.4 (MIT), assets/js/qrcode.js. */
(function () {
  "use strict";

  var CONFIG = {
    UPI_ID: "deepanjanxyz@fam",
    UPI_NAME: "Deepanjan Biswas",
    BTC_ADDRESS: "bc1q08gje2xlg0ntcyx9wurffgn60tvss6963uyy2d",
    ETH_ADDRESS: "0x57650f70f429D7f89271e6A116679C7542E93EE3"
  };

  var modal = document.getElementById("donate-modal");
  if (!modal) return;

  var amountInput = document.getElementById("upi-amount");
  var upiOpen = document.getElementById("upi-open");
  var built = {};

  function upiUri() {
    var params = new URLSearchParams({
      pa: CONFIG.UPI_ID,
      pn: CONFIG.UPI_NAME,
      cu: "INR",
      tn: "Donation to Deepanjan Biswas"
    });
    var amount = parseInt(amountInput && amountInput.value, 10);
    if (Number.isFinite(amount) && amount > 0) params.set("am", String(amount));
    return "upi://pay?" + params.toString();
  }

  function uriFor(key) {
    if (key === "upi") return upiUri();
    if (key === "btc") return "bitcoin:" + CONFIG.BTC_ADDRESS;
    return "ethereum:" + CONFIG.ETH_ADDRESS;
  }

  function paint(key) {
    var slot = modal.querySelector('[data-qr="' + key + '"]');
    if (!slot || typeof qrcode !== "function") return;
    var qr = qrcode(0, "M");
    qr.addData(uriFor(key));
    qr.make();
    slot.innerHTML = qr.createSvgTag({ cellSize: 4, margin: 2, scalable: true });
    built[key] = true;
  }

  function syncUpi() {
    var uri = upiUri();
    if (upiOpen) upiOpen.setAttribute("href", uri);
    paint("upi");
  }

  function open() {
    modal.hidden = false;
    document.body.classList.add("donate-open");
    ["upi", "btc", "eth"].forEach(function (key) {
      if (!built[key]) paint(key);
    });
    var closeBtn = modal.querySelector(".donate-modal__close");
    if (closeBtn) closeBtn.focus();
  }

  function close() {
    modal.hidden = true;
    document.body.classList.remove("donate-open");
  }

  if (amountInput) amountInput.addEventListener("input", syncUpi);

  document.addEventListener("click", function (event) {
    if (event.target.closest("[data-donate-open]")) {
      event.preventDefault();
      open();
      return;
    }
    if (event.target.closest("[data-donate-close]")) {
      event.preventDefault();
      close();
      return;
    }
    var copyBtn = event.target.closest("[data-copy]");
    if (copyBtn && navigator.clipboard) {
      navigator.clipboard.writeText(copyBtn.getAttribute("data-copy")).then(function () {
        var label = copyBtn.textContent;
        copyBtn.textContent = "Copied";
        setTimeout(function () { copyBtn.textContent = label; }, 1400);
      });
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && !modal.hidden) close();
  });

  if (location.hash === "#donate") open();
})();
