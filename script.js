// ===============================
// MOBILE MENU
// ===============================

const menuBtn = document.getElementById("menu-btn");
const mobileMenu = document.getElementById("mobile-menu");

if (menuBtn && mobileMenu) {
  menuBtn.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
  });
}

// ===============================
// FAQ ACCORDION
// ===============================

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
  const content = item.querySelector(".faq-content");
  const icon = item.querySelector(".faq-icon");

  item.addEventListener("click", () => {
    const isOpen = !content.classList.contains("hidden");

    faqItems.forEach((faq) => {
      faq.querySelector(".faq-content")?.classList.add("hidden");
      faq.querySelector(".faq-icon")?.classList.remove("rotate-180");
    });

    if (!isOpen) {
      content.classList.remove("hidden");
      icon.classList.add("rotate-180");
    }
  });
});

// ===============================
// EMAIL FORM VALIDATION
// ===============================

const form = document.getElementById("signup-form");
const emailInput = document.getElementById("email");
const emailError = document.getElementById("email-error");

if (form && emailInput && emailError) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const emailValue = emailInput.value.trim();

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (emailValue === "") {
      emailError.textContent = "Email is required.";
      emailError.classList.remove("hidden");
      emailInput.classList.add("border-red-500");
      return;
    }

    if (!emailPattern.test(emailValue)) {
      emailError.textContent = "Please enter a valid email address.";
      emailError.classList.remove("hidden");
      emailInput.classList.add("border-red-500");
      return;
    }

    // Success
    emailError.classList.add("hidden");
    emailInput.classList.remove("border-red-500");

    alert("Form submitted successfully!");

    form.reset();
  });

  emailInput.addEventListener("input", () => {
    emailError.classList.add("hidden");
    emailInput.classList.remove("border-red-500");
  });
}

// ===============================
// TAB SWITCHING
// ===============================

const tabs = {
  "ticket-list": {
    title: `Monitor and Respond to <br /> All Incoming Tickets`,
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusamus architecto earum impedit laborum exercitationem nobis voluptatem quis aliquam molestiae dignissimos.",
    image: "./assets/ticket-list.png",
  },

  "ticket-view": {
    title: `View Every Ticket <br /> in Detail`,
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque autem distinctio repellendus ipsum beatae eveniet aperiam veritatis officiis possimus expedita.",
    image: "./assets/img2.png",
  },

  automations: {
    title: `Automate Repetitive <br /> Support Tasks`,
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Laboriosam magnam asperiores porro temporibus dolore vero pariatur rerum quasi ullam placeat.",
    image: "./assets/img3.png",
  },

  settings: {
    title: `Customize Your <br /> Helpdesk Experience`,
    description:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Ad deleniti perferendis consequatur tempore molestias eligendi impedit officiis itaque eveniet voluptate.",
    image: "./assets/ready-to.png",
  },
};

const tabButtons = document.querySelectorAll(".tab-btn");

const tabTitle = document.getElementById("tab-title");
const tabDescription = document.getElementById("tab-description");
const tabImage = document.getElementById("tab-image");

if (tabButtons.length && tabTitle && tabDescription && tabImage) {
  tabButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const tab = button.dataset.tab;

      tabButtons.forEach((btn) => {
        btn.classList.remove("active");

        const line = btn.querySelector(".tab-line");

        if (line) {
          line.remove();
        }
      });

      button.classList.add("active");

      const underline = document.createElement("span");

      underline.className =
        "tab-line absolute left-1/2 -translate-x-1/2 bottom-0 w-[105px] h-[2px] bg-[#5b7cff] rounded-full";

      button.appendChild(underline);

      tabTitle.innerHTML = tabs[tab].title;
      tabDescription.textContent = tabs[tab].description;
      tabImage.src = tabs[tab].image;
    });
  });
}