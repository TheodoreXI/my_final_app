import { Card } from "@/components/ui/Card";
import { AvailabilityEditor } from "@/components/doctor/AvailabilityEditor";

export default function DoctorAgendaPage() {
  return (
    <main className="container py-8">
      <h1 className="text-2xl font-semibold">Agenda</h1>
      <Card className="mt-6 p-4">
        <div className="h-80 rounded-input border border-border bg-gradient-to-br from-blue-50 to-green-50" />
      </Card>
      <div className="mt-6">
        <h2 className="text-lg font-semibold">Disponibilites recurrentes</h2>
        <div className="mt-4">
          <AvailabilityEditor />
        </div>
      </div>
    </main>
  );
}
