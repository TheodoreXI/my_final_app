import { Card } from "@/components/ui/Card";

export default function BookingDetailPage() {
  return (
    <main className="container py-8">
      <h1 className="text-2xl font-semibold">Detail du rendez-vous</h1>
      <Card className="mt-6 space-y-3 p-4">
        <p className="font-medium">Dr. Amina Bennani</p>
        <p className="text-sm text-textSecondary">12 mai - 10:20</p>
        <p className="text-sm text-textSecondary">Type: En cabinet</p>
        <p className="text-sm text-textSecondary">Motif: Consultation de suivi</p>
      </Card>
    </main>
  );
}
