import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { sendSms } from "@/lib/sms";

export async function GET() {
  const now = new Date();
  const next24h = new Date(now.getTime() + 24 * 60 * 60 * 1000);

  const reminders = await prisma.medicationReminder.findMany({
    where: { isSent: false, reminderTime: { lte: new Date() } },
    include: { medication: { include: { patient: true } } }
  });

  for (const reminder of reminders) {
    const phone = reminder.medication.patient.phone;
    if (phone) {
      await sendSms(phone, `Rappel medicament: ${reminder.medication.name}`);
    }
    await prisma.medicationReminder.update({
      where: { id: reminder.id },
      data: { isSent: true, sentAt: new Date() }
    });
  }

  const upcoming = await prisma.appointment.findMany({
    where: {
      status: "CONFIRMED",
      startsAt: { gte: now, lte: next24h }
    },
    include: { patient: true }
  });

  for (const appointment of upcoming) {
    if (appointment.patient.phone) {
      await sendSms(
        appointment.patient.phone,
        `Rappel: RDV demain a ${appointment.startsAt.toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" })}`
      );
    }
  }

  const reviewTargets = await prisma.appointment.findMany({
    where: {
      status: "ATTENDED",
      reviewPromptSentAt: null,
      endsAt: { lte: new Date(now.getTime() - 48 * 60 * 60 * 1000) }
    },
    include: { patient: true }
  });

  for (const appointment of reviewTargets) {
    if (appointment.patient.phone) {
      await sendSms(
        appointment.patient.phone,
        "Votre avis compte: partagez votre experience sur DocPoc."
      );
    }
    await prisma.appointment.update({
      where: { id: appointment.id },
      data: { reviewPromptSentAt: new Date() }
    });
  }

  return NextResponse.json({
    medicationReminders: reminders.length,
    appointmentReminders: upcoming.length,
    reviewPrompts: reviewTargets.length
  });
}
