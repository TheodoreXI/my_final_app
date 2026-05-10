import { Card } from "@/components/ui/Card";
import { MedicationReminder } from "@/components/patient/MedicationReminder";
import { Button } from "@/components/ui/Button";

export default function PatientDashboardPage() {
  return (
    <main className="container py-8">
      <Card className="bg-primary p-6 text-white">
        <p className="text-sm">Prochain rendez-vous</p>
        <h1 className="text-2xl font-semibold">Dr. Youssef El Amrani</h1>
        <p className="text-sm">Lundi 10:20 - Cardiologie</p>
        <Button className="mt-4 bg-white text-primary">Voir les details</Button>
      </Card>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <Card className="p-4">
          <h2 className="text-sm font-medium">Medicaments aujourd'hui</h2>
          <div className="mt-4 space-y-3">
            <MedicationReminder name="Metformine" dosage="500 mg" time="08:00" />
            <MedicationReminder name="Vitamine D" dosage="1 capsule" time="13:00" />
          </div>
        </Card>
        <Card className="p-4">
          <h2 className="text-sm font-medium">Instructions post-consultation</h2>
          <p className="mt-3 text-sm text-textSecondary">Hydratation, controle dans 6 semaines, repos pendant 48h.</p>
        </Card>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <Card className="p-4">
          <p className="text-xs text-textMuted">Messages non lus</p>
          <p className="text-2xl font-semibold">2</p>
        </Card>
        <Card className="p-4">
          <p className="text-xs text-textMuted">Ordonnances actives</p>
          <p className="text-2xl font-semibold">3</p>
        </Card>
        <Card className="p-4">
          <p className="text-xs text-textMuted">Avis soumis</p>
          <p className="text-2xl font-semibold">4</p>
        </Card>
      </div>
    </main>
  );
}
