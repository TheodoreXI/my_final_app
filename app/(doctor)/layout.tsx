import { NotificationBell } from "@/components/shared/NotificationBell";

export default function DoctorLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-surface">
        <div className="container flex h-16 items-center justify-between">
          <a href="/" className="text-lg font-semibold tracking-tight text-primary">DocPoc</a>
          <nav className="flex items-center gap-6 text-sm text-textSecondary">
            <a href="/doctor/dashboard">Aujourd'hui</a>
            <a href="/doctor/agenda">Agenda</a>
            <a href="/doctor/analytics">Analytics</a>
            <a href="/doctor/reviews">Avis</a>
          </nav>
          <NotificationBell />
        </div>
      </header>
      {children}
    </div>
  );
}
