import { ReviewCard } from "@/components/shared/ReviewCard";

export default function DoctorReviewsPage() {
  return (
    <main className="container py-8">
      <h1 className="text-2xl font-semibold">Avis patients</h1>
      <div className="mt-6 grid gap-4">
        <ReviewCard rating={5} patientName="Sara M." body="Tres bonne prise en charge" date="Il y a 3 jours" reply="Merci pour votre retour." />
        <ReviewCard rating={4} patientName="Hicham L." body="Explications claires" date="Il y a 1 semaine" />
      </div>
    </main>
  );
}
