import { prisma } from "@/lib/db";

export async function createNotification(userId: string, payload: { type: string; title: string; body: string }) {
  return prisma.notification.create({
    data: {
      userId,
      type: payload.type,
      title: payload.title,
      body: payload.body
    }
  });
}
