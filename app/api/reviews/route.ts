import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";

const reviewSchema = z.object({
  appointmentId: z.string(),
  patientId: z.string(),
  doctorId: z.string(),
  experienceAnswer: z.string(),
  rating: z.number().min(1).max(5)
});

export async function POST(req: Request) {
  const body = await req.json();
  const parsed = reviewSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Donnees invalides" }, { status: 400 });
  }

  const review = await prisma.review.create({
    data: {
      appointmentId: parsed.data.appointmentId,
      patientId: parsed.data.patientId,
      doctorId: parsed.data.doctorId,
      experienceAnswer: parsed.data.experienceAnswer,
      rating: parsed.data.rating,
      isVerified: true,
      isPublished: true
    }
  });

  return NextResponse.json({ reviewId: review.id });
}
