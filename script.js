const GA4_MEASUREMENT_ID = "";

if (/^G-[A-Z0-9]{6,}$/i.test(GA4_MEASUREMENT_ID)) {
  const analyticsScript = document.createElement("script");
  analyticsScript.async = true;
  analyticsScript.src = `https://www.googletagmanager.com/gtag/js?id=${GA4_MEASUREMENT_ID}`;
  document.head.append(analyticsScript);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", GA4_MEASUREMENT_ID);
}

let menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-nav");

if (!menuButton && navigation) {
  menuButton = document.createElement("button");
  menuButton.className = "menu-toggle";
  menuButton.type = "button";
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-controls", "primary-nav");
  menuButton.setAttribute("aria-label", "Open navigation");
  menuButton.innerHTML = "<span></span><span></span><span></span>";
  navigation.parentElement.insertBefore(menuButton, navigation);
}

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    navigation.classList.toggle("is-open", !isOpen);
  });

  navigation.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
      navigation.classList.remove("is-open");
    }
  });
}

document.querySelectorAll("[data-year]").forEach((element) => {
  element.textContent = String(new Date().getFullYear());
});

const heroSlides = document.querySelectorAll(".hero-photo .hero-slide");
if (heroSlides.length > 1 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  let activeHeroSlide = 0;
  window.setInterval(() => {
    heroSlides[activeHeroSlide].classList.remove("is-active");
    activeHeroSlide = (activeHeroSlide + 1) % heroSlides.length;
    heroSlides[activeHeroSlide].classList.add("is-active");
  }, 3000);
}

document.querySelectorAll("[data-whatsapp-form]").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const phone = form.querySelector('input[name="phone"]');
    if (phone instanceof HTMLInputElement) {
      phone.setCustomValidity(
        /^[0-9+(). -]{7,20}$/.test(phone.value)
          ? ""
          : "Enter a valid phone number using digits and common phone punctuation.",
      );
    }
    if (!(form instanceof HTMLFormElement) || !form.reportValidity()) return;

    const values = new FormData(form);
    const lines = [
      `Hello, I would like to send a ${values.get("form_type")}.`,
      `Name: ${values.get("name")}`,
      `Phone: ${values.get("phone")}`,
      `Service: ${values.get("service")}`,
    ];
    const duration = values.get("duration");
    const contactTime = values.get("contact_time");
    if (duration) lines.push(`Preferred care duration: ${duration}`);
    if (contactTime) lines.push(`Preferred contact time: ${contactTime}`);
    const date = values.get("date");
    if (date) lines.push(`Preferred date: ${date}`);
    const message = values.get("message");
    if (message) lines.push(`Care requirement: ${message}`);
    window.gtag?.("event", "enquiry_submit", { service: values.get("service") });
    const whatsappUrl =
      "https://wa.me/919632683510?text=Hello%2C%20I%20would%20like%20to%20make%20a%20home%20care%20enquiry.%20I%20will%20share%20the%20details%20in%20this%20chat.";
    const whatsappWindow = window.open("about:blank", "_blank");
    const note = form.querySelector(".form-note");
    const openWhatsApp = () => {
      if (whatsappWindow) {
        whatsappWindow.opener = null;
        whatsappWindow.location.href = whatsappUrl;
      } else {
        window.location.href = whatsappUrl;
      }
    };

    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      const handleClipboardFailure = () => {
        if (note) note.textContent = "We could not copy your enquiry. Please enter the necessary details directly in WhatsApp. This website does not transmit or store your form details.";
        openWhatsApp();
      };
      try {
        navigator.clipboard.writeText(lines.join("\n"))
          .then(() => {
            if (note) note.textContent = "Enquiry copied to your clipboard. Paste it into WhatsApp to send. This website does not transmit or store your form details.";
            openWhatsApp();
          })
          .catch(handleClipboardFailure);
      } catch {
        handleClipboardFailure();
      }
    } else {
      if (note) note.textContent = "Clipboard access is unavailable. Please enter the necessary details directly in WhatsApp. This website does not transmit or store your form details.";
      openWhatsApp();
    }
  });
});

document.querySelectorAll('a[href^="tel:"], a[href*="wa.me/"]').forEach((link) => {
  link.addEventListener("click", () => {
    const eventName = link.getAttribute("href")?.startsWith("tel:") ? "click_to_call" : "whatsapp_click";
    window.gtag?.("event", eventName);
  });
});
