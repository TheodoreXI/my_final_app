import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";

const prescriptionSchema = z.object({
  doctorId: z.string(),
  appointmentId: z.string(),
  patientId: z.string(),
  medications: z.array(
    z.object({
      name: z.string(),
      dosage: z.string(),
      frequency: z.string(),
      durationDays: z.number().min(1),
      instructions: z.string()
    })
  )
});

export async function POST(req: Request) {
  const body = await req.json();
  const parsed = prescriptionSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Donnees invalides" }, { status: 400 });
  }

  const prescription = await prisma.prescription.create({
    data: {
      doctorId: parsed.data.doctorId,
      appointmentId: parsed.data.appointmentId,
      patientId: parsed.data.patientId,
      medications: parsed.data.medications
    }
  });

  return NextResponse.json({ prescriptionId: prescription.id });
}
