import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { rateLimit } from "@/lib/rateLimit";

const specialties = [
  "CARDIOLOGIE",
  "DERMATOLOGIE",
  "PEDIATRIE",
  "GYNECOLOGIE",
  "DENTISTERIE",
  "OPHTALMOLOGIE",
  "ORL",
  "NEUROLOGIE",
  "PSYCHIATRIE",
  "DIABETOLOGIE"
] as const;

const questionSchema = z.object({
  patientId: z.string().nullable(),
  body: z.string().min(50),
  specialty: z.enum(specialties).nullable()
});

export async function POST(req: Request) {
  const body = await req.json();
  const parsed = questionSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Donnees invalides" }, { status: 400 });
  }

  const key = parsed.data.patientId ? `question:${parsed.data.patientId}` : `question:anonymous`;
  const limiter = rateLimit(key, 5, 24 * 60 * 60 * 1000);
  if (!limiter.allowed) {
    return NextResponse.json({ error: "Limite atteinte" }, { status: 429 });
  }

  const question = await prisma.question.create({
    data: {
      patientId: parsed.data.patientId ?? undefined,
      body: parsed.data.body,
      specialty: parsed.data.specialty ?? undefined
    }
  });

  return NextResponse.json({ questionId: question.id });
}
