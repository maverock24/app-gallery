/* Halo Account — the two interactions the screens actually need:
   the 2FA code field, and the profile save bar. Plain DOM. */

(function () {
  "use strict";

  /* Six single-digit inputs: accept one digit, advance, backspace back. */
  var digits = document.querySelectorAll(".digits input");
  if (digits.length) {
    digits.forEach(function (input, index) {
      input.addEventListener("input", function () {
        input.value = input.value.replace(/[^0-9]/g, "").slice(0, 1);
        if (input.value) {
          input.removeAttribute("aria-invalid");
          if (digits[index + 1]) digits[index + 1].focus();
        }
      });
      input.addEventListener("keydown", function (event) {
        if (event.key === "Backspace" && !input.value) {
          var previous = digits[index - 1];
          if (previous) {
            previous.focus();
            previous.value = "";
          }
        }
      });
    });
  }

  /* Resend timer starts disabled. */
  var resend = document.getElementById("resend");
  if (resend) {
    var seconds = 30;
    var tick = function () {
      seconds -= 1;
      if (seconds <= 0) {
        window.clearInterval(timer);
        resend.disabled = false;
        resend.textContent = "Resend code";
        return;
      }
      var ss = seconds < 10 ? "0" + seconds : String(seconds);
      resend.textContent = "Resend code in 0:" + ss;
    };
    var timer = window.setInterval(tick, 1000);
  }

  /* Recovery code fallback. */
  var recoveryToggle = document.getElementById("recovery-toggle");
  var recovery = document.getElementById("recovery");
  if (recoveryToggle && recovery) {
    recoveryToggle.addEventListener("click", function () {
      var open = recovery.hasAttribute("hidden");
      if (open) {
        recovery.removeAttribute("hidden");
      } else {
        recovery.setAttribute("hidden", "");
      }
      recoveryToggle.setAttribute("aria-expanded", open ? "true" : "false");
      recoveryToggle.textContent = open ? "Hide recovery code" : "Use a recovery code instead";
      if (open) {
        var field = document.getElementById("recovery-code");
        if (field) field.focus();
      }
    });
  }

  /* Profile save bar: disabled until a field changes. */
  var savebar = document.getElementById("savebar");
  var saveButton = document.getElementById("save-profile");
  var saveState = document.getElementById("save-state");
  if (savebar && saveButton && saveState) {
    var form = savebar.closest("form");
    var dirty = function () {
      savebar.classList.add("dirty");
      saveButton.disabled = false;
      saveState.textContent = "Unsaved changes";
    };
    if (form) {
      form.addEventListener("input", dirty);
      form.addEventListener("change", dirty);
      form.addEventListener("reset", function () {
        window.setTimeout(function () {
          savebar.classList.remove("dirty");
          saveButton.disabled = true;
          saveState.textContent = "No unsaved changes";
        }, 0);
      });
      form.addEventListener("submit", function (event) {
        event.preventDefault();
        savebar.classList.remove("dirty");
        saveButton.disabled = true;
        saveState.textContent = "Saved just now";
      });
    }
  }

  /* Reveal-once key: copy to clipboard when permitted. */
  var copyButton = document.getElementById("copy-key");
  if (copyButton) {
    copyButton.addEventListener("click", function () {
      var key = document.getElementById("new-key");
      if (!key) return;
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(key.textContent.trim()).then(function () {
          copyButton.textContent = "Copied";
        }, function () {
          copyButton.textContent = "Select and copy";
        });
      } else {
        copyButton.textContent = "Select and copy";
      }
    });
  }
})();
