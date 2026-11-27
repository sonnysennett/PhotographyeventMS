// Clixor Studio - simple JavaScript interactions

// Reveal the studio site after the welcome screen transitions away
const introScreen = document.getElementById("introScreen");
const siteContent = document.getElementById("siteContent");
const getStarted = document.getElementById("getStarted");
let introFallback;

function finishIntro() {
  if (introScreen.dataset.completed === "true") return;
  introScreen.dataset.completed = "true";
  window.clearTimeout(introFallback);
  siteContent.removeAttribute("inert");
  siteContent.removeAttribute("aria-hidden");
  document.body.classList.remove("intro-active");
  introScreen.remove();
  document.querySelector(".site-header .brand").focus();
}

introScreen.addEventListener("transitionend", function (event) {
  if (event.target === introScreen && event.propertyName === "clip-path") {
    finishIntro();
  }
});

getStarted.addEventListener("click", function () {
  getStarted.disabled = true;
  introScreen.classList.add("is-leaving");
  introFallback = window.setTimeout(finishIntro, 1500);
});

// Reveal page sections and cards as they enter the viewport
const scrollRevealElements = document.querySelectorAll(
  ".about-section > *, .section-heading, .leadership-card, .service-card, .portfolio-card, .package-card, .booking-form, .site-footer > *"
);

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      entry.target.classList.toggle("is-visible", entry.isIntersecting);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });

  scrollRevealElements.forEach(function (element) {
    element.classList.add("scroll-reveal");
    revealObserver.observe(element);
  });
}

// Mobile navigation menu
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", function () {
  mainNav.classList.toggle("show");
  const isOpen = mainNav.classList.contains("show");
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.textContent = isOpen ? "×" : "☰";
});

// Close the mobile menu after selecting a section
document.querySelectorAll(".main-nav a").forEach(function (link) {
  link.addEventListener("click", function () {
    mainNav.classList.remove("show");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

// Portfolio category filters
const filterButtons = document.querySelectorAll(".filter");
const portfolioCards = document.querySelectorAll(".portfolio-card");
const portfolioNote = document.getElementById("portfolioNote");

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    filterButtons.forEach(function (item) {
      item.classList.remove("active");
    });
    button.classList.add("active");

    const selectedCategory = button.dataset.filter;
    let visibleCount = 0;

    portfolioCards.forEach(function (card) {
      const matches = selectedCategory === "all" ||
        card.dataset.category === selectedCategory;
      card.style.display = matches ? "block" : "none";
      if (matches) visibleCount++;
    });

    portfolioNote.textContent = "Showing " + visibleCount + " portfolio categories.";
  });
});

// Search portfolio cards by name
const portfolioSearch = document.getElementById("portfolioSearch");

portfolioSearch.addEventListener("input", function () {
  const searchText = portfolioSearch.value.toLowerCase().trim();
  let visibleCount = 0;

  portfolioCards.forEach(function (card) {
    const cardName = card.dataset.name.toLowerCase();
    const matches = cardName.includes(searchText);
    card.style.display = matches ? "block" : "none";
    if (matches) visibleCount++;
  });

  portfolioNote.textContent = "Found " + visibleCount + " matching categories.";
});

// Switch between normal and grid portfolio layout
const viewToggle = document.getElementById("viewToggle");
const portfolioGrid = document.getElementById("portfolioGrid");

viewToggle.addEventListener("click", function () {
  portfolioGrid.classList.toggle("grid-view");
  viewToggle.textContent = portfolioGrid.classList.contains("grid-view")
    ? "Switch to card view"
    : "Switch to grid view";
});

// Fill the booking package when a package button is clicked
const packageChoice = document.getElementById("packageChoice");

document.querySelectorAll(".package-select").forEach(function (button) {
  button.addEventListener("click", function () {
    packageChoice.value = button.dataset.package;
  });
});

// Booking form: validate details and open WhatsApp with a prepared message
const bookingForm = document.getElementById("bookingForm");
const formMessage = document.getElementById("formMessage");

bookingForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("customerName").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const email = document.getElementById("email").value.trim();
  const eventType = document.getElementById("eventType").value;
  const eventDate = document.getElementById("eventDate").value;
  const venue = document.getElementById("venue").value.trim();
  const selectedPackage = packageChoice.value;
  const requirements = document.getElementById("requirements").value.trim();

  if (!/^[0-9]{10}$/.test(phone)) {
    formMessage.textContent = "Please enter a valid 10-digit mobile number.";
    return;
  }

  const message =
    "Hello Clixor Studio! I would like to enquire about an event.%0A%0A" +
    "Customer Name: " + encodeURIComponent(name) + "%0A" +
    "Mobile: " + encodeURIComponent(phone) + "%0A" +
    "Email: " + encodeURIComponent(email || "Not provided") + "%0A" +
    "Event: " + encodeURIComponent(eventType) + "%0A" +
    "Event Date: " + encodeURIComponent(eventDate) + "%0A" +
    "Venue: " + encodeURIComponent(venue) + "%0A" +
    "Package: " + encodeURIComponent(selectedPackage) + "%0A" +
    "Requirements: " + encodeURIComponent(requirements || "Not provided");

  // This number is taken from the contact shown in the supplied website recording.
  const whatsappNumber = "919025903078";
  window.open("https://wa.me/" + whatsappNumber + "?text=" + message, "_blank");
  formMessage.textContent = "Your WhatsApp enquiry is ready. Please review and send it in WhatsApp.";
});

// Show the back-to-top button after scrolling
const backToTop = document.getElementById("backToTop");

function updateScrollEffects() {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const backgroundShift = reducedMotion ? 0 : Math.min(window.scrollY * 0.004, 18);
  document.body.style.setProperty("--page-scroll-shift", -backgroundShift + "px");
  backToTop.style.display = window.scrollY > 400 ? "block" : "none";
}

window.addEventListener("scroll", updateScrollEffects, { passive: true });
updateScrollEffects();

backToTop.addEventListener("click", function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
});
