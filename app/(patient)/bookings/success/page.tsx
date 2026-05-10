import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export default function BookingSuccessPage() {
  return (
    <main className="container py-8">
      <Card className="p-6 text-center">
        <h1 className="text-2xl font-semibold">Rendez-vous confirme</h1>
        <p className="mt-2 text-sm text-textSecondary">Numero de confirmation: DP-2031</p>
        <p className="mt-2 text-sm text-textSecondary">Vous recevrez un SMS 24h avant votre rendez-vous.</p>
        <Button className="mt-4">Ajouter au calendrier</Button>
      </Card>
    </main>
  );
}
