import type { Metadata } from "next";
import { NotificationBell } from "@/components/shared/NotificationBell";

export const metadata: Metadata = {
  title: "DocPoc",
  description: "Trouvez un medecin au Maroc et prenez rendez-vous en ligne.",
  openGraph: {
    title: "DocPoc",
    description: "Marketplace marocaine de medecins et de rendez-vous en ligne.",
    images: ["/og.png"]
  }
};

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen">
      <header className="border-b border-border bg-surface">
        <div className="container flex h-16 items-center justify-between">
          <a href="/" className="text-lg font-semibold tracking-tight text-primary">DocPoc</a>
          <nav className="flex items-center gap-6 text-sm text-textSecondary">
            <a href="/search">Recherche</a>
            <a href="/questions">Questions</a>
            <a href="/dashboard">Mon espace</a>
          </nav>
          <div className="flex items-center gap-3">
            <button className="btn-outline" aria-label="Changer de langue">FR / AR</button>
            <NotificationBell />
          </div>
        </div>
      </header>
      {children}
      <footer className="border-t border-border bg-surface">
        <div className="container py-10 text-sm text-textSecondary">
          <div className="grid gap-4 md:grid-cols-3">
            <div>
              <p className="font-medium text-textPrimary">DocPoc</p>
              <p>Marketplace marocaine pour medecins et patients.</p>
            </div>
            <div className="space-y-2">
              <a href="/search">Rechercher un medecin</a>
              <a href="/questions">Affliction Board</a>
              <a href="/doctor/dashboard">Espace medecin</a>
            </div>
            <div className="space-y-2">
              <p>CNDP: vos donnees sont protegees.</p>
              <p>Contact: support@docpoc.ma</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
