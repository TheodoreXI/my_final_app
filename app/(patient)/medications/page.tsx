import { Card } from "@/components/ui/Card";
import { MedicationReminder } from "@/components/patient/MedicationReminder";

export default function MedicationsPage() {
  return (
    <main className="container py-8">
      <h1 className="text-2xl font-semibold">Medicaments</h1>
      <Card className="mt-6 p-4">
        <h2 className="text-sm font-medium">Rappels du jour</h2>
        <div className="mt-4 space-y-3">
          <MedicationReminder name="Atorvastatine" dosage="20 mg" time="09:00" />
          <MedicationReminder name="Omeprazole" dosage="1 comprime" time="21:00" />
        </div>
      </Card>
    </main>
  );
}
