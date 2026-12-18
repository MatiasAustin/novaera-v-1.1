import { dbStore } from "./db";
import { DEFAULT_APP_SETTINGS } from "./types";

/**
 * NOVAERA WHATSAPP HANDOFF HELPER
 * Links to lead consultant's WhatsApp contact.
 * Configured dynamically via Admin Settings with fallback to DEFAULT_APP_SETTINGS.
 */

export const DEFAULT_WHATSAPP_NUMBER = DEFAULT_APP_SETTINGS.whatsappNumber; // Default 6589282026

export function getWhatsAppNumber(): string {
  try {
    if (typeof window !== "undefined") {
      const settings = dbStore.getAppSettings();
      if (settings?.whatsappNumber) {
        const clean = settings.whatsappNumber.replace(/\D/g, "");
        if (clean.length >= 8) return clean;
      }
    }
  } catch (e) {
    // SSR fallback
  }

  if (typeof process !== "undefined" && process.env.NEXT_PUBLIC_WHATSAPP_NUMBER) {
    const raw = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER.replace(/\D/g, "");
    if (raw.length >= 8) return raw;
  }
  return DEFAULT_WHATSAPP_NUMBER;
}

export function getConsultantName(): string {
  try {
    if (typeof window !== "undefined") {
      const settings = dbStore.getAppSettings();
      if (settings?.consultantName) return settings.consultantName;
    }
  } catch (e) {}
  return DEFAULT_APP_SETTINGS.consultantName;
}

export function getFormattedWhatsAppNumber(): string {
  const num = getWhatsAppNumber();
  if (num.startsWith("65") && num.length === 10) {
    return `+65 ${num.slice(2, 6)} ${num.slice(6)}`;
  }
  if (num.startsWith("62")) {
    return `+62 ${num.slice(2, 5)} ${num.slice(5, 9)} ${num.slice(9)}`;
  }
  return `+${num}`;
}

export interface WhatsAppLinkParams {
  name?: string;
  company?: string;
  service?: string;
  customMessage?: string;
}

export function getWhatsAppLink(params?: WhatsAppLinkParams): string {
  const number = getWhatsAppNumber();
  const consultant = getConsultantName();

  let message = `Hi ${consultant}, I completed the project qualification on the NOVAERA website and would like to review our scope.`;

  if (params?.customMessage) {
    message = params.customMessage;
  } else if (params?.name && params?.company) {
    message = `Hi ${consultant}, my name is ${params.name} from ${params.company}. I qualified our project on NOVAERA for ${params.service || "growth services"} and would love to review next steps.`;
  } else if (params?.service) {
    message = `Hi ${consultant}, I just completed the qualification for NOVAERA's ${params.service} service.`;
  }

  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function getWhatsAppUrl(service?: string, customMessage?: string): string {
  return getWhatsAppLink({
    service,
    customMessage,
  });
}

export function getQualifiedWhatsAppLink(lead: {
  name: string;
  businessName: string;
  serviceNeeded: string;
  budget?: string;
  timeline?: string;
}): string {
  const number = getWhatsAppNumber();
  const consultant = getConsultantName();
  const msg = `Hi ${consultant}, I just completed the Project Qualifier on NOVAERA for ${lead.businessName}.

Name: ${lead.name}
Service: ${lead.serviceNeeded}
${lead.budget ? `Target Budget: ${lead.budget}\n` : ""}${lead.timeline ? `Timeline: ${lead.timeline}\n` : ""}
I'd like to discuss our project scope and team availability.`;

  return `https://wa.me/${number}?text=${encodeURIComponent(msg)}`;
}
