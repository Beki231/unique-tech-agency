const TELEGRAM_HANDLE = "Aropc";
const form = document.getElementById("inquiryForm");
const toast = document.getElementById("toast");
const yearEl = document.getElementById("year");

if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

let toastTimer;

function showToast(message, isError = false) {
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.toggle("error", isError);
  toast.classList.add("show");

  toastTimer = setTimeout(() => {
    toast.classList.remove("show");
  }, 3500);
}

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("clientName").value.trim();
    const budget = document.getElementById("clientBudget").value.trim() || "Not specified";
    const service = document.getElementById("serviceType").value;
    const details = document.getElementById("projectDetails").value.trim();

    if (!name || !details) {
      showToast("Please enter your name and project details.", true);
      return;
    }

    const payload = [
      "New Inquiry — Unique Tech Agency",
      `Name: ${name}`,
      `Service: ${service}`,
      `Budget: ${budget}`,
      `Details: ${details}`
    ].join("\n");

    const url = `https://t.me/${TELEGRAM_HANDLE}?text=${encodeURIComponent(payload)}`;
    showToast("Opening Telegram @Aropc...");

    setTimeout(() => {
      window.open(url, "_blank", "noopener,noreferrer");
      form.reset();
    }, 650);
  });
}
