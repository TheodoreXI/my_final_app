import { Card } from "@/components/ui/Card";

export default function PrescriptionsPage() {
  return (
    <main className="container py-8">
      <h1 className="text-2xl font-semibold">Ordonnances</h1>
      <Card className="mt-6 p-4">
        <p className="font-medium">Ordonnance #DP-2031</p>
        <p className="text-sm text-textSecondary">Statut: approuvee</p>
        <p className="text-sm text-textSecondary">Dr. Youssef El Amrani</p>
      </Card>
    </main>
  );
}
