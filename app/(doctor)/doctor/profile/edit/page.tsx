import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

export default function DoctorProfileEditPage() {
  return (
    <main className="container py-8">
      <h1 className="text-2xl font-semibold">Modifier mon profil</h1>
      <Card className="mt-6 p-4">
        <div className="grid gap-3 md:grid-cols-2">
          <input className="input" placeholder="Prenom" aria-label="Prenom" />
          <input className="input" placeholder="Nom" aria-label="Nom" />
          <input className="input" placeholder="Specialite" aria-label="Specialite" />
          <input className="input" placeholder="Adresse" aria-label="Adresse" />
        </div>
        <textarea className="input mt-4 h-28" placeholder="Bio" aria-label="Bio" />
        <Button className="mt-4">Enregistrer</Button>
      </Card>
    </main>
  );
}
