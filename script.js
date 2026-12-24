// Paste the Formspree form URL here, e.g. "https://formspree.io/f/abcdwxyz" (public, not a secret)
const FORM_ENDPOINT = "";
const menu = document.getElementById("menu"), nav = document.getElementById("nav");
menu.addEventListener("click", () => menu.setAttribute("aria-expanded", nav.classList.toggle("open")));
document.querySelectorAll("form[data-subject]").forEach(form => {
  const status = form.querySelector(".status"), button = form.querySelector("button");
  const date = form.querySelector('[type="date"]');
  if (date) date.min = new Date().toLocaleDateString("en-CA", { timeZone: "Europe/London" });
  if (!FORM_ENDPOINT) { button.disabled = true; status.textContent = "Online requests are not open yet. Please use LinkedIn."; }
  form.addEventListener("submit", async e => {
    e.preventDefault();
    button.disabled = true; status.textContent = "Sending…";
    const data = new FormData(form); data.append("_subject", form.dataset.subject);
    try {
      const res = await fetch(FORM_ENDPOINT, { method: "POST", body: data, headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error();
      form.reset(); status.textContent = "Thank you. Your request was sent. It is not a confirmed booking.";
    } catch { status.textContent = "Sorry, it could not be sent. Please use LinkedIn."; }
    button.disabled = false;
  });
});
