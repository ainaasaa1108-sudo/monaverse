(function () {
  function padZero(num) {
    return num < 10 ? "0" + num : String(num);
  }

  function updateClock() {
    var now = new Date();
    var clockEl = document.getElementById("mv-live-clock");
    var greetingEl = document.getElementById("mv-greeting");

    var hour = now.getHours();
    var greeting = "Welcome to MonaVerse";
    if (hour >= 5 && hour < 12) {
      greeting = "Good Morning • Welcome to MonaVerse";
    } else if (hour >= 12 && hour < 18) {
      greeting = "Good Afternoon • Welcome to MonaVerse";
    } else if (hour >= 18 && hour < 22) {
      greeting = "Good Evening • Welcome to MonaVerse";
    } else {
      greeting = "Late Night in MonaVerse";
    }

    if (greetingEl) {
      greetingEl.textContent = greeting;
    }

    if (clockEl) {
      var days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
      var months = [
        "Jan", "Feb", "Mar", "Apr", "May", "Jun",
        "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"
      ];

      var dateText =
        days[now.getDay()] +
        ", " +
        padZero(now.getDate()) +
        " " +
        months[now.getMonth()] +
        " " +
        now.getFullYear();

      var hours12 = now.getHours() % 12;
      if (hours12 === 0) {
        hours12 = 12;
      }
      var ampm = now.getHours() >= 12 ? "PM" : "AM";

      var timeText =
        padZero(hours12) +
        ":" +
        padZero(now.getMinutes()) +
        ":" +
        padZero(now.getSeconds()) +
        " " +
        ampm;

      clockEl.innerHTML =
        '<span class="clock-date">' +
        dateText +
        '</span><span class="clock-sep">•</span><span class="clock-time">' +
        timeText +
        "</span>";
    }
  }

  function initScrollMotion() {
    var items = document.querySelectorAll(".reveal-on-scroll");
    if (!items.length) return;

    function updateVisibility() {
      var vh = window.innerHeight || document.documentElement.clientHeight;

      items.forEach(function (el) {
        var rect = el.getBoundingClientRect();
        var enterPoint = vh * 0.88;
        var exitTopPoint = vh * 0.14;

        if (rect.top < enterPoint && rect.bottom > exitTopPoint) {
          el.classList.add("is-visible");
          el.classList.remove("is-exited-up");
        } else if (rect.bottom <= exitTopPoint) {
          el.classList.remove("is-visible");
          el.classList.add("is-exited-up");
        } else {
          el.classList.remove("is-visible");
          el.classList.remove("is-exited-up");
        }
      });
    }

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility);
  }

  function initControls() {
    updateClock();
    setInterval(updateClock, 1000);
    initScrollMotion();

    var banner = document.getElementById("mv-notice-banner");
    var closeBtn = document.getElementById("mv-close-notice");
    if (banner && closeBtn) {
      closeBtn.addEventListener("click", function () {
        banner.style.display = "none";
      });
    }

    var copyBtn = document.getElementById("mv-copy-email");
    var statusEl = document.getElementById("mv-copy-status");
    if (copyBtn && statusEl) {
      copyBtn.addEventListener("click", function () {
        var emailText = copyBtn.getAttribute("data-email") || "mona@example.com";
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(emailText).catch(function () {});
        }
        statusEl.textContent = "Copied: " + emailText;
        setTimeout(function () {
          statusEl.textContent = "";
        }, 3000);
      });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initControls);
  } else {
    initControls();
  }
})();