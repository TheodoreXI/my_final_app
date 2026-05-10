import type { Metadata } from "next";
import Image from "next/image";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { BookingSlotPicker } from "@/components/shared/BookingSlotPicker";
import { SmartRecommendation } from "@/components/shared/SmartRecommendation";
import { ReviewCard } from "@/components/shared/ReviewCard";
import { StarRating } from "@/components/shared/StarRating";
import { Button } from "@/components/ui/Button";

export function generateMetadata(): Metadata {
  const title = "Dr. Youssef El Amrani - Cardiologie - DocPoc";
  const description = "Prenez rendez-vous avec Dr. Youssef El Amrani a Casablanca.";
  return {
    title,
    description,
    alternates: { canonical: "https://docpoc.ma/doctor/dr-youssef-el-amrani" },
    openGraph: { title, description }
  };
}

const slots = [
  {
    label: "Aujourd'hui",
    date: "2026-05-10",
    slots: [
      { label: "14:20", value: "14:20", isAvailable: true },
      { label: "15:00", value: "15:00", isAvailable: false },
      { label: "16:40", value: "16:40", isAvailable: true }
    ]
  },
  {
    label: "Demain",
    date: "2026-05-11",
    slots: [
      { label: "09:00", value: "09:00", isAvailable: true },
      { label: "10:20", value: "10:20", isAvailable: true },
      { label: "11:40", value: "11:40", isAvailable: true }
    ]
  }
];

const showRecommendation = true;

export default function DoctorProfilePage() {
  return (
    <main className="container grid gap-6 py-8 lg:grid-cols-[320px_1fr]">
      <aside className="space-y-4 lg:sticky lg:top-6">
        <Card className="p-4">
          <div className="flex flex-col items-center text-center">
            <Image src="https://images.unsplash.com/photo-1537368910025-700350fe46c7" alt="Photo du medecin" width={140} height={140} className="rounded-full" />
            <h1 className="mt-4 text-xl font-semibold">Dr. Youssef El Amrani</h1>
            <p className="text-sm text-textSecondary">Cardiologie</p>
            <div className="mt-3 flex items-center gap-2">
              <StarRating rating={4} />
              <span className="text-sm text-textSecondary">(52 avis)</span>
            </div>
            <Badge className="mt-3">Medecin actif</Badge>
          </div>
          <div className="mt-4 space-y-3 text-sm">
            <div>
              <p className="text-textMuted">Langues</p>
              <div className="mt-2 flex flex-wrap gap-2">
                <Badge>FR</Badge>
                <Badge>AR</Badge>
                <Badge>DARIJA</Badge>
              </div>
            </div>
            <div>
              <p className="text-textMuted">Mutuelles</p>
              <div className="mt-2 flex flex-wrap gap-2">
                <Badge>CNSS</Badge>
                <Badge>CNOPS</Badge>
                <Badge>Wafa</Badge>
              </div>
            </div>
            <p className="text-textSecondary">Tarif consultation: 450 DH</p>
            <p className="text-textSecondary">Maarif, Casablanca</p>
          </div>
          <div className="mt-4 h-32 rounded-input border border-border bg-gradient-to-br from-blue-50 to-green-50" />
          <Badge className="mt-3">Teleconsultation disponible</Badge>
        </Card>
      </aside>

      <section className="space-y-6">
        {showRecommendation ? (
          <SmartRecommendation
            originalName="Youssef"
            alternative={{
              name: "Amina Bennani",
              slug: "dr-amina-bennani-2",
              rating: 5,
              fee: 380,
              distance: "2.4 km",
              nextSlot: "Demain 10:20",
              photoUrl: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1"
            }}
          />
        ) : null}

        <Card className="space-y-4 p-4">
          <div className="flex items-center justify-between">
            <p className="text-lg font-semibold">Reserver un rendez-vous</p>
            <div className="flex gap-2">
              <Button variant="outline">En cabinet</Button>
              <Button variant="outline">Teleconsultation</Button>
            </div>
          </div>
          <BookingSlotPicker days={slots} onSelect={() => {}} />
          <Button>Confirmer le creneau</Button>
        </Card>

        <div className="space-y-4">
          <h2 className="section-title">Avis patients</h2>
          <ReviewCard rating={5} patientName="Sara M." body="Consultation tres claire et rassurante." date="Il y a 2 jours" />
          <ReviewCard rating={4} patientName="Hicham L." body="Bon suivi, ponctuel." date="Il y a 1 semaine" reply="Merci pour votre confiance." />
        </div>

        <div className="space-y-4">
          <h2 className="section-title">A propos</h2>
          <Card className="p-4 text-sm text-textSecondary">
            Cardiologue a Casablanca, specialiste du suivi cardiaque et de la prevention. 12 ans d'experience en clinique privee.
          </Card>
        </div>

        <div className="space-y-4">
          <h2 className="section-title">Questions & Reponses</h2>
          <Card className="p-4 text-sm text-textSecondary">
            120 reponses publiees sur l'Affliction Board.
          </Card>
        </div>
      </section>

      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "MedicalBusiness",
            name: "Dr. Youssef El Amrani",
            address: {
              "@type": "PostalAddress",
              addressLocality: "Casablanca",
              streetAddress: "Maarif"
            },
            medicalSpecialty: "Cardiology",
            url: "https://docpoc.ma/doctor/dr-youssef-el-amrani"
          })
        }}
      />
    </main>
  );
}
