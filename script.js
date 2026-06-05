const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".primary-nav");
const navGroups = document.querySelectorAll(".nav-group");
const filterButtons = document.querySelectorAll(".filter-bar button");
const galleryCards = document.querySelectorAll(".gallery-card");
const modal = document.querySelector("#image-modal");
const modalImage = modal?.querySelector("img");
const modalClose = modal?.querySelector(".modal-close");
const contactForm = document.querySelector("#contact-form");

menuButton?.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

navGroups.forEach((group) => {
  const button = group.querySelector("button");
  button?.addEventListener("click", () => {
    if (window.matchMedia("(max-width: 980px)").matches) {
      group.classList.toggle("open");
    }
  });
});

document.querySelectorAll(".primary-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton?.setAttribute("aria-expanded", "false");
    navGroups.forEach((group) => group.classList.remove("open"));
  });
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((item) => item.classList.toggle("active", item === button));
    galleryCards.forEach((card) => {
      card.hidden = filter !== "all" && card.dataset.category !== filter;
    });
  });
});

document.querySelectorAll("[data-modal-src]").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    if (!modal || !modalImage) return;
    modalImage.src = trigger.dataset.modalSrc;
    modalImage.alt = trigger.querySelector("img")?.alt || "Champion Components image preview";
    modal.showModal();
  });
});

modalClose?.addEventListener("click", () => modal.close());

modal?.addEventListener("click", (event) => {
  const rect = modal.getBoundingClientRect();
  const isBackdrop =
    event.clientX < rect.left ||
    event.clientX > rect.right ||
    event.clientY < rect.top ||
    event.clientY > rect.bottom;

  if (isBackdrop) modal.close();
});

contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(contactForm);
  const name = String(data.get("name") || "").trim();
  const phone = String(data.get("phone") || "").trim();
  const email = String(data.get("email") || "").trim();
  const message = String(data.get("message") || "").trim();
  const note = contactForm.querySelector(".form-note");

  if (!name || !phone || !email || !message) {
    note.textContent = "Please fill in all fields before submitting.";
    return;
  }

  const subject = encodeURIComponent(`Website enquiry from ${name}`);
  const body = encodeURIComponent(
    `Name: ${name}\nPhone: ${phone}\nEmail: ${email}\n\nMessage:\n${message}`
  );

  note.textContent = "Opening your email app with the enquiry details.";
  window.location.href = `mailto:ccplindia@gmail.com?subject=${subject}&body=${body}`;
});
