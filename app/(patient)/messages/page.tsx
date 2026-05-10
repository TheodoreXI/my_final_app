import { Card } from "@/components/ui/Card";

export default function MessagesPage() {
  return (
    <main className="container py-8">
      <h1 className="text-2xl font-semibold">Messages securises</h1>
      <Card className="mt-6 p-4">
        <p className="font-medium">Cabinet Dr. Salma El Fassi</p>
        <p className="text-sm text-textSecondary">Votre ordonnance est disponible.</p>
      </Card>
    </main>
  );
}
