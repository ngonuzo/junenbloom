import type { StylingInquiryRecord } from "@/lib/db/store";
import { adminEmails } from "@/lib/auth/session";
import { sendEmail } from "./email";

/**
 * Tells the founders by email when someone writes through the site (FR-74), so
 * messages do not sit unseen in the studio. Replying to the alert replies to
 * the sender. Failures are logged; the message is already saved either way.
 */
async function alertFounders(subject: string, lines: string[], replyTo?: string): Promise<void> {
  const to = adminEmails();
  if (!to.length) return;
  const sent = await sendEmail({ to, subject, text: lines.filter((l) => l !== undefined).join("\n"), replyTo });
  if (!sent.ok) console.error(`Founder alert "${subject}" failed:`, sent.error);
}

export function alertContactMessage(m: {
  name?: string;
  email?: string;
  phone?: string;
  topic?: string;
  message?: string;
}): Promise<void> {
  return alertFounders(
    `New message: ${m.topic || "General inquiry"} from ${m.name || "a visitor"}`,
    [
      `${m.name || "(no name)"}, ${m.email || "(no email)"}${m.phone ? `, ${m.phone}` : ""}`,
      `Topic: ${m.topic || "General inquiry"}`,
      "",
      m.message || "",
      "",
      "Reply to this email to answer them directly.",
    ],
    m.email
  );
}

export function alertStylingInquiry(i: StylingInquiryRecord, origin: string): Promise<void> {
  const base = (process.env.NEXT_PUBLIC_SITE_URL || origin).replace(/\/$/, "");
  return alertFounders(
    `New styling inquiry ${i.publicId}: ${i.optionName}`,
    [
      `${i.customerName}, ${i.customerEmail}, ${i.customerPhone}`,
      `Area: ${i.areaAndPostal} (${i.spaceCategory})`,
      `Preferred dates: ${i.preferredDates.join(", ") || "none given"}`,
      `Budget: ${i.budgetBand || "not given"}`,
      i.notes ? `Notes: ${i.notes}` : "",
      "",
      `Open the studio: ${base}/admin`,
      "Reply to this email to answer them directly.",
    ],
    i.customerEmail
  );
}
