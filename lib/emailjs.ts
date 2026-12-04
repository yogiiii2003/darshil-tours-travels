import { emailjsConfig, isEmailConfigured, business } from "@/config/business";

/**
 * Sends the booking through EmailJS.
 * The variables it sends come from emailParams() in lib/booking.ts, plus {{business_name}}.
 * Ready-made template: docs/emailjs-template.html. Setup guide: docs/EMAILJS-SETUP.md
 */
export async function sendBookingEmail(params: Record<string, string>) {
  if (!isEmailConfigured) return { ok: false as const, reason: "not-configured" as const };
  const emailjs = (await import("@emailjs/browser")).default;
  try {
    await emailjs.send(
      emailjsConfig.serviceId,
      emailjsConfig.templateId,
      { business_name: business.name, ...params },
      { publicKey: emailjsConfig.publicKey, limitRate: { throttle: 10000 } },
    );
    return { ok: true as const };
  } catch (error) {
    console.error("EmailJS error", error);
    return { ok: false as const, reason: "failed" as const };
  }
}
