const mainImg = document.querySelector(".main-content-pic img");
const thumbs = document.querySelectorAll(".thumb");

thumbs.forEach((thumb, index) => {
  thumb.addEventListener("click", () => {
    const newSrc = `images${index + 1}.jpg`;

    mainImg.src = newSrc;
  });
});

// -----------------------------
// FAQ ACCORDION
// -----------------------------

const faqBtns = document.querySelectorAll(".faq-question");

faqBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const item = btn.parentElement;
    const answer = item.querySelector(".faq-answer");

    if (!answer) return;

    const open = answer.style.display === "block";

    document.querySelectorAll(".faq-answer").forEach((a) => {
      a.style.display = "none";
    });

    if (!open) {
      answer.style.display = "block";
    }
  });
});

// -----------------------------
// INDUSTRY SLIDER
// -----------------------------
const container = document.querySelector(".industry-cards");

document.querySelector(".right").onclick = () => {
  container.scrollLeft += 300;
};

document.querySelector(".left").onclick = () => {
  container.scrollLeft -= 300;
};

const slider = document.querySelector(".industry-cards");
const leftBtn = document.querySelector(".arrow-left");
const rightBtn = document.querySelector(".arrow-right");

rightBtn.onclick = () => {
  slider.scrollLeft += 320;
};

leftBtn.onclick = () => {
  slider.scrollLeft -= 320;
};

if (arrows.length === 2) {
  arrows[0].addEventListener("click", () => {
    industryContainer.scrollLeft -= 320;
  });

  arrows[1].addEventListener("click", () => {
    industryContainer.scrollLeft += 320;
  });
}

// -----------------------------
// PROCESS TABS
// -----------------------------

const tabs = document.querySelectorAll(".tab");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((t) => t.classList.remove("active"));

    tab.classList.add("active");
  });
});

// -----------------------------
// TESTIMONIAL AUTO SLIDER
// -----------------------------

const testimonialSlider = document.querySelector(".testimonial-slider");

let scrollPosition = 0;

setInterval(() => {
  if (!testimonialSlider) return;

  scrollPosition += 370;

  if (scrollPosition >= testimonialSlider.scrollWidth) {
    scrollPosition = 0;
  }

  testimonialSlider.scrollTo({
    left: scrollPosition,
    behavior: "smooth",
  });
}, 3500);

// -----------------------------
// CATALOGUE EMAIL VALIDATION
// -----------------------------

const catalogueBtn = document.querySelector(".catalogue-form button");

if (catalogueBtn) {
  catalogueBtn.addEventListener("click", () => {
    const emailInput = document.querySelector(".catalogue-form input");
    const email = emailInput.value.trim();

    const pattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if (email === "") {
      alert("Please enter your email");
      return;
    }

    if (!pattern.test(email)) {
      alert("Enter valid email");
      return;
    }

    alert("Catalogue request sent!");

    emailInput.value = "";
  });
}

// -----------------------------
// CTA FORM VALIDATION
// -----------------------------

const ctaBtn = document.querySelector(".cta-form button");

if (ctaBtn) {
  ctaBtn.addEventListener("click", () => {
    const inputs = document.querySelectorAll(".cta-form input");

    let valid = true;

    inputs.forEach((input) => {
      if (input.value.trim() === "") {
        valid = false;
      }
    });

    if (!valid) {
      alert("Please fill all fields");
      return;
    }

    alert("Quote request submitted!");
  });
}
