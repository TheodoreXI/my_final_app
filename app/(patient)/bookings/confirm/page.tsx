import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export default function BookingConfirmPage() {
  return (
    <main className="container py-8">
      <h1 className="text-2xl font-semibold">Confirmer le rendez-vous</h1>
      <Card className="mt-6 space-y-3 p-4">
        <p className="font-medium">Dr. Amina Bennani</p>
        <p className="text-sm text-textSecondary">12 mai - 10:20</p>
        <p className="text-sm text-textSecondary">Type: Teleconsultation</p>
        <p className="text-sm text-textSecondary">Tarif: 380 DH</p>
        <textarea className="input h-24" placeholder="Motif de consultation (optionnel)" aria-label="Motif" />
        <input className="input" placeholder="Mutuelle" aria-label="Mutuelle" />
        <Button>Confirmer</Button>
      </Card>
    </main>
  );
}
