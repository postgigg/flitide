import { Resend } from "resend";

function getResend() {
  return new Resend(process.env.RESEND_API_KEY!);
}

export async function sendCheckInEmail(
  to: string,
  firstName: string,
  productName: string,
  monthsAgo: number,
  checkInUrl: string
) {
  return getResend().emails.send({
    from: "FliTide <checkin@flitide.com>",
    to,
    subject: `Your ${productName} — ${monthsAgo} months later. Would you buy it again?`,
    html: `
      <div style="font-family: 'Nunito Sans', sans-serif; max-width: 480px; margin: 0 auto; padding: 40px 20px; color: #1C1917;">
        <img src="${process.env.NEXT_PUBLIC_APP_URL}/logo.svg" alt="FliTide" style="height: 24px; margin-bottom: 32px;" />
        <p style="font-size: 16px; font-weight: 300; line-height: 1.6; margin-bottom: 8px;">
          Hey ${firstName},
        </p>
        <p style="font-size: 16px; font-weight: 300; line-height: 1.6; margin-bottom: 24px;">
          You bought your <strong>${productName}</strong> ${monthsAgo} months ago. Quick question:
        </p>
        <p style="font-family: 'Fraunces', serif; font-size: 22px; font-weight: 900; margin-bottom: 24px;">
          Would you buy it again?
        </p>
        <a href="${checkInUrl}" style="display: inline-block; font-family: 'IBM Plex Mono', monospace; font-size: 11px; text-transform: uppercase; letter-spacing: 1.2px; background: #C2410C; color: #FDFBF7; padding: 14px 28px; border-radius: 3px; text-decoration: none;">
          Share Your Verdict
        </a>
        <p style="font-size: 12px; color: #A8A29E; margin-top: 40px; line-height: 1.5;">
          Takes 10 seconds. Your feedback helps future buyers make better decisions.
        </p>
        <hr style="border: none; border-top: 1px solid #D6D3D1; margin: 24px 0;" />
        <p style="font-size: 11px; color: #A8A29E;">
          Powered by FliTide · <a href="${checkInUrl}?unsubscribe=1" style="color: #A8A29E;">Unsubscribe</a>
        </p>
      </div>
    `,
  });
}
