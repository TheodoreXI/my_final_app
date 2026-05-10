import { AppointmentRow } from "@/components/doctor/AppointmentRow";
import { StatCard } from "@/components/doctor/StatCard";
import { Card } from "@/components/ui/Card";

export default function DoctorDashboardPage() {
  return (
    <main className="container py-8">
      <h1 className="text-2xl font-semibold">Bonjour Dr. El Amrani - 10 mai 2026</h1>
      <div className="mt-6 grid gap-4 md:grid-cols-4">
        <StatCard label="RDV aujourd'hui" value="6" />
        <StatCard label="Bookings ce mois" value="84" />
        <StatCard label="Note moyenne" value="4.6" />
        <StatCard label="Vues profil" value="1 240" helper="Cette semaine" />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[2fr_1fr]">
        <Card className="p-4">
          <h2 className="text-sm font-medium">Rendez-vous du jour</h2>
          <div className="mt-4">
            <AppointmentRow time="09:00" patient="Sara M." reason="Controle" status="Confirme" />
            <AppointmentRow time="10:30" patient="Hicham L." reason="Suivi" status="En attente" />
            <AppointmentRow time="12:00" patient="Imane K." reason="Teleconsult" status="Confirme" />
          </div>
        </Card>
        <Card className="p-4">
          <h2 className="text-sm font-medium">Alertes</h2>
          <ul className="mt-4 space-y-3 text-sm text-textSecondary">
            <li>3 nouveaux avis a traiter</li>
            <li>5 questions dans votre specialite</li>
            <li>2 messages non lus</li>
          </ul>
        </Card>
      </div>
    </main>
  );
}
