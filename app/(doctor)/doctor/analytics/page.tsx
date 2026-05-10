import { Card } from "@/components/ui/Card";
import { StatCard } from "@/components/doctor/StatCard";

export default function DoctorAnalyticsPage() {
  return (
    <main className="container py-8">
      <h1 className="text-2xl font-semibold">Analytics</h1>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        <StatCard label="Taux de conversion" value="18%" helper="vs moyenne 12%" />
        <StatCard label="No-show" value="4%" />
        <StatCard label="Bookings mensuels" value="84" />
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <Card className="p-4">
          <p className="text-sm font-medium">Vues profil (30j)</p>
          <div className="mt-3 h-40 rounded-input border border-border bg-gradient-to-br from-blue-50 to-green-50" />
        </Card>
        <Card className="p-4">
          <p className="text-sm font-medium">Sources de trafic</p>
          <div className="mt-3 h-40 rounded-input border border-border bg-gradient-to-br from-blue-50 to-green-50" />
        </Card>
      </div>
      <div className="mt-6">
        <Card className="p-4">
          <p className="text-sm font-medium">No-show par jour</p>
          <div className="mt-3 h-40 rounded-input border border-border bg-gradient-to-br from-blue-50 to-green-50" />
        </Card>
      </div>
    </main>
  );
}
