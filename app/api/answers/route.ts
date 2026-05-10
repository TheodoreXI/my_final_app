import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/db";
import { rateLimit } from "@/lib/rateLimit";

const answerSchema = z.object({
  questionId: z.string(),
  doctorId: z.string(),
  body: z.string().min(400)
});

const bannedPatterns = [/vous avez/i, /votre diagnostic/i, /vous n'avez pas besoin/i];

export async function POST(req: Request) {
  const body = await req.json();
  const parsed = answerSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Donnees invalides" }, { status: 400 });
  }

  const limiter = rateLimit(`answer:${parsed.data.doctorId}`, 20, 24 * 60 * 60 * 1000);
  if (!limiter.allowed) {
    return NextResponse.json({ error: "Limite atteinte" }, { status: 429 });
  }

  const flagged = bannedPatterns.some((pattern) => pattern.test(parsed.data.body));

  const answer = await prisma.answer.create({
    data: {
      questionId: parsed.data.questionId,
      doctorId: parsed.data.doctorId,
      body: `${parsed.data.body}\n\nCette reponse est une orientation generale et ne constitue pas un acte medical.`,
      isPublished: !flagged
    }
  });

  return NextResponse.json({ answerId: answer.id, flagged });
}
