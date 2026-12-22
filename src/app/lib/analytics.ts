declare global {
  interface Window {
    gtag?: (command: "event", name: string, params?: Record<string, string>) => void;
  }
}

// Records a sent contact form as a lead. Never pass names, emails, phone
// numbers or message text here: Google Analytics must not receive them.
export function trackLead(interest: string) {
  window.gtag?.("event", "generate_lead", { form_name: "contact", interest });
}
