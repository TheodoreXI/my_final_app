import { NotificationBell } from "@/components/shared/NotificationBell";

export default function PatientLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-surface">
        <div className="container flex h-16 items-center justify-between">
          <a href="/" className="text-lg font-semibold tracking-tight text-primary">DocPoc</a>
          <nav className="flex items-center gap-6 text-sm text-textSecondary">
            <a href="/dashboard">Dashboard</a>
            <a href="/bookings">Rendez-vous</a>
            <a href="/prescriptions">Ordonnances</a>
            <a href="/medications">Medicaments</a>
          </nav>
          <NotificationBell />
        </div>
      </header>
      {children}
    </div>
  );
}
