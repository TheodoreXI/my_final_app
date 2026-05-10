import { auth, currentUser } from "@clerk/nextjs/server";

export async function getCurrentUser() {
  const user = await currentUser();
  return user;
}

export function getSessionRole() {
  const { sessionClaims } = auth();
  return sessionClaims?.publicMetadata?.role as string | undefined;
}
