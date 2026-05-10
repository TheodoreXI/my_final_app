import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export default function DoctorPrescriptionsPage() {
  return (
    <main className="container py-8">
      <h1 className="text-2xl font-semibold">E-ordonnances</h1>
      <Card className="mt-6 p-4">
        <h2 className="text-sm font-medium">Nouvelle ordonnance</h2>
        <div className="mt-4 space-y-3">
          <input className="input" placeholder="Patient" aria-label="Patient" />
          <input className="input" placeholder="Medicaments" aria-label="Medicaments" />
          <Button>Soumettre pour validation</Button>
        </div>
      </Card>
    </main>
  );
}
