import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { rateLimit } from "@/lib/rateLimit";

const bookingSchema = z.object({
  patientId: z.string(),
  doctorId: z.string(),
  startsAt: z.string(),
  endsAt: z.string(),
  type: z.enum(["IN_PERSON", "TELECONSULT"]),
  reason: z.string().optional()
});

const locks = new Map<string, number>();

function lockSlot(key: string, ttlMs: number) {
  const now = Date.now();
  const existing = locks.get(key);
  if (existing && existing > now) return false;
  locks.set(key, now + ttlMs);
  return true;
}

export async function POST(req: Request) {
  const body = await req.json();
  const parsed = bookingSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Donnees invalides" }, { status: 400 });
  }

  const limiter = rateLimit(`booking:${parsed.data.patientId}`, 10, 24 * 60 * 60 * 1000);
  if (!limiter.allowed) {
    return NextResponse.json({ error: "Limite atteinte" }, { status: 429 });
  }

  const slotKey = `${parsed.data.doctorId}:${parsed.data.startsAt}`;
  if (!lockSlot(slotKey, 5 * 60 * 1000)) {
    return NextResponse.json({ error: "Creneau verrouille" }, { status: 409 });
  }

  const appointment = await prisma.appointment.create({
    data: {
      patientId: parsed.data.patientId,
      doctorId: parsed.data.doctorId,
      startsAt: new Date(parsed.data.startsAt),
      endsAt: new Date(parsed.data.endsAt),
      type: parsed.data.type,
      status: "CONFIRMED",
      reason: parsed.data.reason
    }
  });

  return NextResponse.json({ appointmentId: appointment.id });
}
