import { Card } from "@/components/ui/Card";

export default function DoctorTeleconsultPage() {
  return (
    <main className="container py-8">
      <h1 className="text-2xl font-semibold">Teleconsultations</h1>
      <Card className="mt-6 p-4">
        <p className="font-medium">Session video a 15:00</p>
        <p className="text-sm text-textSecondary">Lien securise partage avec le patient.</p>
      </Card>
    </main>
  );
}
