// ==========================================================
// OFFBEAT Dance Academy - shared JavaScript
// This one file is loaded on all five pages. Each feature
// first checks that its elements exist on the current page.
// ==========================================================


// ---------- 1. MOBILE NAVIGATION MENU ----------
var menuToggle = document.getElementById("menu-toggle");
var siteNav = document.getElementById("site-nav");

if (menuToggle && siteNav) {
  // open / close the menu when the button is clicked
  menuToggle.addEventListener("click", function () {
    var isOpen = siteNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "Close" : "Menu";
  });

  // close the menu again after a link is clicked
  var navLinks = siteNav.querySelectorAll("a");
  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      siteNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.textContent = "Menu";
    });
  });
}


// ---------- 2. SMOOTH SCROLLING FOR #LINKS ON THE SAME PAGE ----------
var internalLinks = document.querySelectorAll('a[href^="#"]');

internalLinks.forEach(function (link) {
  link.addEventListener("click", function (event) {
    var targetId = link.getAttribute("href");
    if (targetId.length > 1) {
      var targetElement = document.querySelector(targetId);
      if (targetElement) {
        event.preventDefault();
        targetElement.scrollIntoView({ behavior: "smooth" });
      }
    }
  });
});


// ---------- 3. BROKEN IMAGE FALLBACK ----------
// If an online image fails to load, show a coloured box with the
// alt text instead, so the layout never collapses.
var fallbackColours = ["#D8C9F0", "#E9A9B9", "#C5CFB7"];
var allImages = document.querySelectorAll("img");

allImages.forEach(function (img, index) {
  if (img.id === "lightbox-image") {
    return; // the lightbox image starts empty on purpose, so skip it
  }
  img.addEventListener("error", function () {
    var box = document.createElement("div");
    box.className = "img-fallback cover-img";
    box.style.backgroundColor = fallbackColours[index % fallbackColours.length];
    box.textContent = img.alt;
    img.replaceWith(box);
  });
});


// ---------- 4. CLASS FILTER (classes.html) ----------
var styleFilter = document.getElementById("style-filter");
var levelFilter = document.getElementById("level-filter");

if (styleFilter && levelFilter) {
  var classCards = document.querySelectorAll(".class-card");
  var timetableRows = document.querySelectorAll(".timetable tbody tr");
  var noResults = document.getElementById("no-results");
  var filterCount = document.getElementById("filter-count");

  // Decide if an element matches the chosen style and level.
  // Each element has data-style="hip-hop" and data-level="beginner intermediate"
  function matchesFilters(element, chosenStyle, chosenLevel) {
    var elementStyle = element.getAttribute("data-style");
    var elementLevels = element.getAttribute("data-level");

    var styleMatches = (chosenStyle === "all") || (elementStyle === chosenStyle);
    var levelMatches = (chosenLevel === "all") || (elementLevels.indexOf(chosenLevel) !== -1);

    return styleMatches && levelMatches;
  }

  // Show or hide the cards and timetable rows
  function applyFilters() {
    var chosenStyle = styleFilter.value;
    var chosenLevel = levelFilter.value;
    var visibleCards = 0;

    classCards.forEach(function (card) {
      if (matchesFilters(card, chosenStyle, chosenLevel)) {
        card.style.display = "";
        visibleCards++;
      } else {
        card.style.display = "none";
      }
    });

    timetableRows.forEach(function (row) {
      if (matchesFilters(row, chosenStyle, chosenLevel)) {
        row.style.display = "";
      } else {
        row.style.display = "none";
      }
    });

    noResults.style.display = (visibleCards === 0) ? "block" : "none";
    filterCount.textContent = "Showing " + visibleCards + " of " + classCards.length + " styles";
  }

  styleFilter.addEventListener("change", applyFilters);
  levelFilter.addEventListener("change", applyFilters);

  // the "Reset" button puts both dropdowns back to "all"
  var resetButton = document.getElementById("reset-filters");
  if (resetButton) {
    resetButton.addEventListener("click", function () {
      styleFilter.value = "all";
      levelFilter.value = "all";
      applyFilters();
    });
  }

  applyFilters();
}


// ---------- 5. GALLERY LIGHTBOX (journal.html) ----------
var lightbox = document.getElementById("lightbox");
var galleryImages = document.querySelectorAll(".gallery img");

if (lightbox && galleryImages.length > 0) {
  var lightboxImage = document.getElementById("lightbox-image");
  var lightboxCaption = document.getElementById("lightbox-caption");
  var closeButton = document.getElementById("lightbox-close");

  function openLightbox(img) {
    // use a larger version of the image (swap the width in the URL)
    lightboxImage.src = img.src.replace("w=800", "w=1600");
    lightboxImage.alt = img.alt;
    lightboxCaption.textContent = img.alt;
    lightbox.classList.add("open");
    closeButton.focus();
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    lightboxImage.removeAttribute("src");
  }

  galleryImages.forEach(function (img) {
    img.addEventListener("click", function () {
      openLightbox(img);
    });
  });

  closeButton.addEventListener("click", closeLightbox);

  // clicking the dark background also closes it
  lightbox.addEventListener("click", function (event) {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  // pressing Escape closes it
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeLightbox();
    }
  });
}


// ---------- 6. REGISTRATION FORM VALIDATION (journal.html) ----------
var registrationForm = document.getElementById("registration-form");

if (registrationForm) {
  var successMessage = document.getElementById("success-message");

  // Show an error under a field
  function showError(fieldId, message) {
    var field = document.getElementById(fieldId);
    var group = field.closest(".form-group");
    group.classList.add("has-error");
    group.querySelector(".error-message").textContent = message;
    field.setAttribute("aria-invalid", "true");
  }

  // Remove the error from a field
  function clearError(fieldId) {
    var field = document.getElementById(fieldId);
    var group = field.closest(".form-group");
    group.classList.remove("has-error");
    field.removeAttribute("aria-invalid");
  }

  // Very basic email check: something@something.something
  function isValidEmail(email) {
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
  }

  // Check every field. Returns true only if everything is fine.
  function validateForm() {
    var isValid = true;

    var fullName = document.getElementById("full-name").value.trim();
    var email = document.getElementById("email").value.trim();
    var age = document.getElementById("age").value.trim();
    var danceStyle = document.getElementById("dance-style").value;
    var experience = document.getElementById("experience").value;
    var message = document.getElementById("message").value.trim();

    // full name
    if (fullName === "") {
      showError("full-name", "Please enter your full name.");
      isValid = false;
    } else if (fullName.length < 2) {
      showError("full-name", "Your name looks too short.");
      isValid = false;
    } else {
      clearError("full-name");
    }

    // email
    if (email === "") {
      showError("email", "Please enter your email address.");
      isValid = false;
    } else if (!isValidEmail(email)) {
      showError("email", "Please enter a valid email, like name@example.com.");
      isValid = false;
    } else {
      clearError("email");
    }

    // age (we accept 12 to 99)
    if (age === "") {
      showError("age", "Please enter your age.");
      isValid = false;
    } else if (isNaN(age) || Number(age) < 12 || Number(age) > 99) {
      showError("age", "Age must be a number between 12 and 99.");
      isValid = false;
    } else {
      clearError("age");
    }

    // dance style dropdown
    if (danceStyle === "") {
      showError("dance-style", "Please choose a dance style.");
      isValid = false;
    } else {
      clearError("dance-style");
    }

    // experience dropdown
    if (experience === "") {
      showError("experience", "Please choose your experience level.");
      isValid = false;
    } else {
      clearError("experience");
    }

    // message
    if (message === "") {
      showError("message", "Please write a short message.");
      isValid = false;
    } else if (message.length < 10) {
      showError("message", "Please write at least 10 characters.");
      isValid = false;
    } else {
      clearError("message");
    }

    return isValid;
  }

  // When the form is submitted
  registrationForm.addEventListener("submit", function (event) {
    event.preventDefault(); // stop the page from reloading
    successMessage.classList.remove("show");

    if (validateForm()) {
      var firstName = document.getElementById("full-name").value.trim().split(" ")[0];
      document.getElementById("success-name").textContent = firstName;
      successMessage.classList.add("show");
      registrationForm.reset();
      successMessage.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  });

  // Remove an error as soon as the user starts fixing the field
  var formFields = registrationForm.querySelectorAll("input, select, textarea");
  formFields.forEach(function (field) {
    field.addEventListener("input", function () {
      clearError(field.id);
    });
  });

  // If we arrived from a "Enquire" button, e.g. journal.html?style=jazz#join,
  // pre-select that dance style in the dropdown.
  var urlParams = new URLSearchParams(window.location.search);
  var styleFromUrl = urlParams.get("style");
  if (styleFromUrl) {
    document.getElementById("dance-style").value = styleFromUrl;
  }
}


// ---------- 7. FOOTER YEAR ----------
var yearSpan = document.getElementById("current-year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}
