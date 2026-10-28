export const WHATSAPP = "https://wa.me/";

export const whatsappLink = (message: string) => `${WHATSAPP}?text=${encodeURIComponent(message)}`;
