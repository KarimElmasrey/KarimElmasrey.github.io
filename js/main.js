const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
const navLinks = [...document.querySelectorAll(".nav-link")];
const scrollTop = document.getElementById("scrollTop");

menuToggle?.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.innerHTML = isOpen ? '<i class="bi bi-x-lg"></i>' : '<i class="bi bi-list"></i>';
});

navLinks.forEach(link => link.addEventListener("click", () => {
  mainNav.classList.remove("open");
  menuToggle?.setAttribute("aria-expanded", "false");
  if (menuToggle) menuToggle.innerHTML = '<i class="bi bi-list"></i>';
}));

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => revealObserver.observe(el));

const sections = [...document.querySelectorAll("main section[id]")];
function updateScrollUI() {
  const y = window.scrollY + 150;
  let current = "home";
  sections.forEach(section => {
    if (y >= section.offsetTop) current = section.id;
  });
  navLinks.forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${current}`));
  scrollTop?.classList.toggle("show", window.scrollY > 450);
}
window.addEventListener("scroll", updateScrollUI, { passive: true });
updateScrollUI();
scrollTop?.addEventListener("click", event => {
  event.preventDefault();
  window.scrollTo({ top: 0, behavior: "smooth" });
});
document.getElementById("year").textContent = new Date().getFullYear();

// Contact form: sends the message to Karim's email via Web3Forms.
// Get a free access key at https://web3forms.com (enter workkarim35@gmail.com)
// and paste it below — it is a public key, safe to keep in frontend code.
const WEB3FORMS_ACCESS_KEY = "b180e8ba-640f-4bb2-ade0-a28e075adf15";
const form = document.getElementById("contact-form");
const status = document.getElementById("status");
form?.addEventListener("submit", async event => {
  event.preventDefault();
  const submit = form.querySelector('button[type="submit"]');
  const data = new FormData(form);
  status.textContent = "Sending your message...";
  status.style.color = "#c5f59a";
  submit.disabled = true;
  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify({
        access_key: WEB3FORMS_ACCESS_KEY,
        name: data.get("name"),
        email: data.get("email"),
        subject: `Portfolio message: ${data.get("subject")}`,
        message: data.get("message")
      })
    });
    const result = await response.json().catch(() => ({}));
    if (response.ok && result.success) {
      status.textContent = "Message sent successfully. Thank you!";
      form.reset();
    } else {
      status.textContent = result.message || "Could not send the message. Please email me directly at workkarim35@gmail.com.";
      status.style.color = "#ff9b91";
    }
  } catch {
    status.textContent = "Could not send the message. Please email me directly at workkarim35@gmail.com.";
    status.style.color = "#ff9b91";
  } finally {
    submit.disabled = false;
  }
});
