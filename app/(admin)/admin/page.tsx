import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export default function AdminPage() {
  return (
    <main className="container py-8">
      <h1 className="text-2xl font-semibold">Moderation</h1>
      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <Card className="p-4">
          <p className="font-medium">Avis signales</p>
          <p className="text-sm text-textSecondary">3 avis a verifier</p>
          <Button className="mt-3">Voir</Button>
        </Card>
        <Card className="p-4">
          <p className="font-medium">Ordonnances en attente</p>
          <p className="text-sm text-textSecondary">5 demandes</p>
          <Button className="mt-3">Approuver</Button>
        </Card>
      </div>
    </main>
  );
}
