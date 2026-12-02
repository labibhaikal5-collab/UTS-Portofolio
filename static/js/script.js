document.addEventListener("DOMContentLoaded", () => {
  const mobileMenuBtn = document.getElementById("mobile-menu");
  const sidebar = document.getElementById("sidebar");
  const navLinks = document.querySelectorAll(".sidebar-link");

  if (mobileMenuBtn && sidebar) {
    mobileMenuBtn.addEventListener("click", () => {
      const isOpen = sidebar.classList.toggle("open");
      mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        sidebar.classList.remove("open");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  const sections = document.querySelectorAll("main section[id]");
  const updateActiveLink = () => {
    const scrollPos = window.scrollY + 140;
    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute("id");

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
        });
      }
    });
  };

  window.addEventListener("scroll", updateActiveLink);
  updateActiveLink();

  const skillsToggles = document.querySelectorAll(".skills-item-toggle");
  skillsToggles.forEach((btn) => {
    btn.addEventListener("click", () => {
      const span = btn.querySelector("span");
      if (!span) return;
      span.textContent = span.textContent.trim() === "+" ? "−" : "+";
    });
  });

  const contactForm = document.querySelector(".contact-form");
  if (contactForm) {
    contactForm.setAttribute("novalidate", "");

    let notifBox = contactForm.querySelector(".form-notif");
    if (!notifBox) {
      notifBox = document.createElement("div");
      notifBox.className = "form-notif";
      notifBox.setAttribute("role", "status");
      notifBox.setAttribute("aria-live", "polite");
      contactForm.prepend(notifBox);
    }

    let toastEl = document.querySelector(".toast-notif");
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.className = "toast-notif";
      toastEl.setAttribute("role", "status");
      toastEl.setAttribute("aria-live", "polite");
      document.body.appendChild(toastEl);
    }

    let hideTimer;

    function isValidEmailWithAtAndDot(emailValue) {
      const trimmed = emailValue.trim();
      const atIndex = trimmed.indexOf("@");
      if (atIndex <= 0 || atIndex !== trimmed.lastIndexOf("@")) {
        return false;
      }
      const domainPart = trimmed.slice(atIndex + 1);
      const dotIndex = domainPart.indexOf(".");
      if (dotIndex <= 0 || dotIndex === domainPart.length - 1) {
        return false;
      }
      return true;
    }

    function showNotification(message, isError = false) {
      notifBox.textContent = message;
      notifBox.classList.toggle("is-error", isError);
      notifBox.classList.add("is-visible");

      toastEl.textContent = message;
      toastEl.classList.toggle("is-error", isError);
      toastEl.classList.add("is-visible");

      clearTimeout(hideTimer);
      hideTimer = setTimeout(() => {
        notifBox.classList.remove("is-visible");
        toastEl.classList.remove("is-visible");
      }, 4500);
    }

    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const nameInput = contactForm.querySelector('input[name="name"]');
      const emailInput = contactForm.querySelector('input[name="email"]');
      const messageInput = contactForm.querySelector('textarea[name="message"]');

      const rawName = nameInput ? nameInput.value.trim() : "";
      const rawEmail = emailInput ? emailInput.value.trim() : "";
      const rawMessage = messageInput ? messageInput.value.trim() : "";

      if (!rawName || !rawEmail || !rawMessage) {
        showNotification("Mohon lengkapi nama, email, dan pesan terlebih dahulu.", true);
        return;
      }

      if (!isValidEmailWithAtAndDot(rawEmail)) {
        showNotification(
          "Format email tidak valid. Pastikan alamat email mengandung tanda '@' dan '.' (contoh: nama@domain.com).",
          true
        );
        emailInput?.focus();
        return;
      }

      showNotification(
        `Pesan dari ${rawName} telah terkirim. Terima kasih telah menghubungi saya.`,
        false
      );
      contactForm.reset();
    });
  }
});

document.querySelectorAll(".photo-card").forEach((card) => {
  const img = card.querySelector("img");

  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    card.style.setProperty("--rx", `${-y * 8}deg`);
    card.style.setProperty("--ry", `${x * 8}deg`);
    img.style.setProperty("--tx", `${-x * 20}px`);
    img.style.setProperty("--ty", `${-y * 10}px`);
  });

  card.addEventListener("mouseleave", () => {
    card.style.setProperty("--rx", "0deg");
    card.style.setProperty("--ry", "0deg");
    img.style.setProperty("--tx", "0px");
    img.style.setProperty("--ty", "0px");
  });
});