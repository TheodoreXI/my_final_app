import Twilio from "twilio";

export function getTwilioClient() {
  if (!process.env.TWILIO_ACCOUNT_SID || !process.env.TWILIO_AUTH_TOKEN) {
    throw new Error("Missing Twilio credentials");
  }

  return Twilio(process.env.TWILIO_ACCOUNT_SID, process.env.TWILIO_AUTH_TOKEN);
}

export async function sendSms(to: string, body: string) {
  const client = getTwilioClient();
  if (!process.env.TWILIO_FROM_NUMBER) {
    throw new Error("Missing TWILIO_FROM_NUMBER");
  }

  return client.messages.create({ to, from: process.env.TWILIO_FROM_NUMBER, body });
}
