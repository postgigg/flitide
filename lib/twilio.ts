import twilio from "twilio";

function getClient() {
  return twilio(
    process.env.TWILIO_ACCOUNT_SID!,
    process.env.TWILIO_AUTH_TOKEN!
  );
}

export async function sendSMS(to: string, body: string) {
  return getClient().messages.create({
    to,
    from: process.env.TWILIO_PHONE_NUMBER!,
    body,
  });
}

export function buildCheckInSMS(
  firstName: string,
  productName: string,
  monthsAgo: number,
  checkInUrl: string
) {
  return `Hey ${firstName} — you bought your ${productName} ${monthsAgo} months ago.\nQuick question: would you buy it again?\nTap here: ${checkInUrl}\n— FliTide`;
}
