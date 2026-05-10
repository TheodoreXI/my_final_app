import { Card } from "@/components/ui/Card";

export default function VerifyPage() {
  return (
    <main className="container py-8">
      <h1 className="text-2xl font-semibold">Verification ordonnance</h1>
      <Card className="mt-6 p-4">
        <p className="font-medium">Dr. Youssef El Amrani</p>
        <p className="text-sm text-textSecondary">Patient: Sara M.</p>
        <p className="text-sm text-textSecondary">Statut: approuvee</p>
        <ul className="mt-3 list-disc pl-5 text-sm text-textSecondary">
          <li>Metformine 500 mg - 2x/jour</li>
          <li>Omeprazole 20 mg - 1x/jour</li>
        </ul>
      </Card>
    </main>
  );
}
