/**
 * contactConfig.js
 * ─────────────────────────────────────────────────────────────────
 * SINGLE SOURCE OF TRUTH for all contact / social links.
 * Edit only this file to update any URL, handle, or contact detail.
 * Every component imports from here — nothing is hard-coded elsewhere.
 * ─────────────────────────────────────────────────────────────────
 */

export const contactConfig = {
  /* ── Identity ─────────────────────────────────────────────── */
  name: "Yasara Dissanayake",
  shortName: "Yasara",
  title: "AI & ML Engineer • Data Analytics",
  status: "Open to Graduate Roles · Available Now",

  /* ── Location ─────────────────────────────────────────────── */
  location: {
    display: "Colombo, Sri Lanka",
    city: "Colombo",
    country: "Sri Lanka",
    relocation: "Open to Remote & Relocation",
  },

  /* ── Email ────────────────────────────────────────────────── */
  email: {
    address: "yasaradissanayake2002@gmail.com",
    mailto: "mailto:yasaradissanayake2002@gmail.com",
    label: "Gmail",
  },

  /* ── Phone ────────────────────────────────────────────────── */
  phone: {
    display: "+94 763 776 393",
    raw: "+94763776393",
    tel: "tel:+94763776393",
  },

  /* ── CV / Resume ──────────────────────────────────────────── */
  resume: {
    available: true,
    url: "./Yasara_Dissanayake_CV.pdf",
    requestSubject: "CV Request — Yasara Dissanayake",
  },

  /* ── Social Profiles ──────────────────────────────────────── */
  socials: {
    github: {
      label: "GitHub",
      username: "YasaraD",
      handle: "@YasaraD",
      url: "https://github.com/YasaraD",
    },
    linkedin: {
      label: "LinkedIn",
      username: "yasara-dissanayake",
      handle: "in/yasara-dissanayake",
      url: "https://www.linkedin.com/in/yasara-dissanayake/",
    },
    whatsapp: {
      label: "WhatsApp",
      url: "https://wa.me/94763776393",
    },
  },
};

/**
 * createMailtoLink(subjectOrOptions, body?, senderName?, senderEmail?)
 *
 * Supports two call signatures:
 *   1. createMailtoLink({ to, subject, body })          — object form (ProjectModal)
 *   2. createMailtoLink(subject, body, name, email)     — positional form (Contact)
 *
 * @returns {string}  mailto: URL
 */
export function createMailtoLink(subjectOrOptions, body = "", senderName = "", senderEmail = "") {
  let to = contactConfig.email.address;
  let subject = "";
  let bodyText = "";

  if (subjectOrOptions && typeof subjectOrOptions === "object") {
    // Object form
    to = subjectOrOptions.to || to;
    subject = subjectOrOptions.subject || "";
    bodyText = subjectOrOptions.body || "";
  } else {
    // Positional form
    subject = subjectOrOptions || "";
    bodyText = body || "";
    if (senderName || senderEmail) {
      bodyText = bodyText
        ? `${bodyText}\n\n— ${senderName}${senderEmail ? ` <${senderEmail}>` : ""}`
        : `— ${senderName}${senderEmail ? ` <${senderEmail}>` : ""}`;
    }
  }

  // Use encodeURIComponent (not URLSearchParams) so spaces become %20 —
  // many mail clients show URLSearchParams' "+" literally in mailto links.
  const params = [];
  if (subject) params.push(`subject=${encodeURIComponent(subject)}`);
  if (bodyText) params.push(`body=${encodeURIComponent(bodyText)}`);
  const qs = params.join("&");
  return `mailto:${to}${qs ? `?${qs}` : ""}`;
}

