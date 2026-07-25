import { whatsappConfig } from "@/config/homepage";

export interface EnquiryData {
  name: string;
  phone: string;
  shootType: string;
  eventDate: string;
  location: string;
  message: string;
}

export function buildWhatsAppUrl(data?: Partial<EnquiryData>): string {
  const lines = data?.name
    ? [
        `Hi! I'd like to enquire about your services.`,
        ``,
        `Name: ${data.name}`,
        `WhatsApp: ${data.phone}`,
        `Shooting: ${data.shootType || "Not specified"}`,
        data.eventDate ? `Date: ${data.eventDate}` : "",
        data.location ? `Location: ${data.location}` : "",
        data.message ? `\n${data.message}` : "",
      ]
        .filter(Boolean)
        .join("\n")
    : whatsappConfig.defaultMessage;

  return `https://wa.me/${whatsappConfig.phone}?text=${encodeURIComponent(lines)}`;
}

export function openWhatsApp(data?: Partial<EnquiryData>) {
  window.open(buildWhatsAppUrl(data), "_blank", "noopener,noreferrer");
}
