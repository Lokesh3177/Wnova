// ─── DATA PULLED FROM .ENV ───────────────────────────────────────
const WHATSAPP_NUMBER = import.meta.env.VITE_WHATSAPP_NUMBER;
const WHATSAPP_MESSAGE = import.meta.env.VITE_WHATSAPP_MESSAGE;
const CALENDLY_URL = import.meta.env.VITE_CALENDLY_URL;
const EMAIL = import.meta.env.VITE_CONTACT_EMAIL;
const EMAIL_SUBJECT = import.meta.env.VITE_EMAIL_SUBJECT;
const EMAIL_BODY = import.meta.env.VITE_EMAIL_BODY;
// ─────────────────────────────────────────────────────────────────

export const ctaLinks = {
  whatsapp: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`,
  calendly: CALENDLY_URL,
  email: `mailto:${EMAIL}?subject=${encodeURIComponent(EMAIL_SUBJECT)}&body=${encodeURIComponent(EMAIL_BODY)}`,
  contact: "#contact",
};

// Scrolls to #contact section smoothly
export function scrollToContact() {
  const el = document.getElementById("contact");
  if (el) el.scrollIntoView({ behavior: "smooth" });
}

// Opens WhatsApp in new tab
export function openWhatsApp() {
  window.open(ctaLinks.whatsapp, "_blank");
}

// Opens Calendly in new tab
export function openCalendly() {
  window.open(ctaLinks.calendly, "_blank");
}

// Opens email client
export function openEmail() {
  window.location.href = ctaLinks.email;
}