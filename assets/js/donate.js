/* Donate modal: opens from any [data-donate-open] trigger, builds the QR
   codes on first open, copies addresses to the clipboard. The QR encoder is
   qrcode-generator 2.0.4 (MIT), loaded from assets/js/qrcode.js. */
(function () {
  "use strict";

  var modal = document.getElementById("donate-modal");
  if (!modal) return;

  var PAY = {
    upi: "upi://pay?pa=deepanjanxyz%40fam&pn=Deepanjan%20Biswas",
    btc: "bitcoin:bc1q08gje2xlg0ntcyx9wurffgn60tvss6963uyy2d",
    eth: "ethereum:0x57650f70f429D7f89271e6A116679C7542E93EE3"
  };

  var built = false;

  function buildQr() {
    if (built || typeof qrcode !== "function") return;
    Object.keys(PAY).forEach(function (key) {
      var slot = modal.querySelector('[data-qr="' + key + '"]');
      if (!slot) return;
      var qr = qrcode(0, "M");
      qr.addData(PAY[key]);
      qr.make();
      slot.innerHTML = qr.createSvgTag({ cellSize: 4, margin: 2, scalable: true });
    });
    built = true;
  }

  function open() {
    modal.hidden = false;
    document.body.classList.add("donate-open");
    buildQr();
    var closeBtn = modal.querySelector(".donate-modal__close");
    if (closeBtn) closeBtn.focus();
  }

  function close() {
    modal.hidden = true;
    document.body.classList.remove("donate-open");
  }

  document.addEventListener("click", function (event) {
    var opener = event.target.closest("[data-donate-open]");
    if (opener) {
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

  /* privacy.html and conduct.html send people to index.html#donate */
  if (location.hash === "#donate") open();
})();
