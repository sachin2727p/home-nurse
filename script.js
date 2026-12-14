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

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#primary-nav");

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
    const date = values.get("date");
    const message = values.get("message");
    if (date) lines.push(`Preferred date: ${date}`);
    if (message) lines.push(`Message: ${message}`);

    window.location.href = `https://wa.me/919632683510?text=${encodeURIComponent(lines.join("\n"))}`;
  });
});
