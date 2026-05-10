import "./globals.css";
import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600", "700"] });

export const metadata: Metadata = {
  title: "DocPoc",
  description: "Trouvez un medecin au Maroc et prenez rendez-vous en ligne.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000")
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const shouldBypassClerk =
    process.env.NODE_ENV === "development" && !process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY;

  const content = (
    <html lang="fr">
      <body className={inter.className}>{children}</body>
    </html>
  );

  if (shouldBypassClerk) {
    return content;
  }

  return <ClerkProvider>{content}</ClerkProvider>;
}
