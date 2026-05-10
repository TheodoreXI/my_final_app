import type { Metadata } from "next";
import { SymptomGrid } from "@/components/shared/SymptomGrid";
import { QuestionCard } from "@/components/shared/QuestionCard";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "Trouvez le bon medecin a Casablanca - DocPoc",
  description: "Prenez rendez-vous en ligne, lisez les avis de vrais patients, consultez a distance.",
  openGraph: {
    title: "Trouvez le bon medecin a Casablanca - DocPoc",
    description: "Prenez rendez-vous en ligne, lisez les avis de vrais patients, consultez a distance."
  }
};

const testimonials = [
  {
    name: "Nadia A.",
    quote: "J'ai trouve un cardiologue disponible en 24h. Reservation rapide et claire."
  },
  {
    name: "Hassan M.",
    quote: "Les avis verifies m'ont aide a choisir. Tres bonne experience."
  },
  {
    name: "Salma R.",
    quote: "Teleconsultation facile, rappel SMS pratique."
  }
];

const questions = [
  { id: "1", body: "Douleurs abdominales depuis 3 jours, que faire ?", specialty: "Gastro", timeAgo: "Il y a 2h", viewCount: 120, answerCount: 2 },
  { id: "2", body: "Boutons persistants sur le visage", specialty: "Dermatologie", timeAgo: "Il y a 4h", viewCount: 90, answerCount: 1 },
  { id: "3", body: "Essoufflement apres effort", specialty: "Cardiologie", timeAgo: "Il y a 1j", viewCount: 220, answerCount: 4 }
];

export default function LandingPage() {
  return (
    <main>
      <section className="bg-surface">
        <div className="container grid gap-8 py-16 md:grid-cols-2">
          <div className="space-y-6">
            <h1 className="text-4xl font-semibold tracking-tight">Trouvez le bon medecin a Casablanca</h1>
            <p className="text-lg text-textSecondary">Prenez rendez-vous en ligne, lisez les avis de vrais patients, consultez a distance.</p>
            <div className="card grid gap-3 p-4 md:grid-cols-3">
              <input className="input" placeholder="Specialite" aria-label="Specialite" />
              <input className="input" placeholder="Ville" aria-label="Ville" />
              <button className="btn-primary">Rechercher</button>
            </div>
            <div className="flex flex-wrap gap-3 text-sm text-textSecondary">
              <span className="badge">50 000+ patients</span>
              <span className="badge">1 200+ medecins</span>
              <span className="badge">Avis verifies</span>
            </div>
          </div>
          <div className="card h-full bg-gradient-to-br from-blue-50 to-green-50 p-8">
            <h2 className="text-xl font-semibold">Disponible aujourd'hui</h2>
            <p className="mt-2 text-sm text-textSecondary">Explorez les prochaines disponibilites a Casablanca.</p>
            <div className="mt-6 space-y-3">
              <div className="rounded-input border border-border bg-surface p-3 text-sm">Dr. Amina Bennani - Dermatologie - 16:20</div>
              <div className="rounded-input border border-border bg-surface p-3 text-sm">Dr. Youssef El Amrani - Cardiologie - 18:00</div>
              <div className="rounded-input border border-border bg-surface p-3 text-sm">Dr. Salma El Fassi - Gynecologie - 19:40</div>
            </div>
          </div>
        </div>
      </section>

      <section className="container py-12">
        <p className="text-sm font-medium text-textSecondary">Vous ne savez pas quel specialiste consulter ?</p>
        <h2 className="section-title mt-2">Selectionnez votre symptome</h2>
        <div className="mt-6">
          <SymptomGrid />
        </div>
      </section>

      <section className="bg-background">
        <div className="container grid gap-6 py-12 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.name} className="p-4">
              <p className="text-sm text-textSecondary">"{testimonial.quote}"</p>
              <p className="mt-3 text-sm font-medium">{testimonial.name}</p>
            </Card>
          ))}
        </div>
        <div className="container grid gap-4 pb-12 md:grid-cols-3">
          <Card className="p-4">
            <p className="text-xs text-textMuted">Consultations reservees</p>
            <p className="text-2xl font-semibold">240 000+</p>
          </Card>
          <Card className="p-4">
            <p className="text-xs text-textMuted">Medecins verifies</p>
            <p className="text-2xl font-semibold">1 200+</p>
          </Card>
          <Card className="p-4">
            <p className="text-xs text-textMuted">Villes couvertes</p>
            <p className="text-2xl font-semibold">28</p>
          </Card>
        </div>
      </section>

      <section className="container py-12">
        <h2 className="section-title">Comment ca marche</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <Card className="p-4">
            <p className="text-sm font-medium">1. Decrivez votre probleme</p>
            <p className="text-sm text-textSecondary">Recherchez par symptome ou specialite.</p>
          </Card>
          <Card className="p-4">
            <p className="text-sm font-medium">2. Choisissez votre medecin</p>
            <p className="text-sm text-textSecondary">Comparez les avis verifies et les tarifs.</p>
          </Card>
          <Card className="p-4">
            <p className="text-sm font-medium">3. Prenez rendez-vous en 2 clics</p>
            <p className="text-sm text-textSecondary">Confirmation immediate et SMS de rappel.</p>
          </Card>
        </div>
      </section>

      <section className="bg-surface">
        <div className="container py-12">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="section-title">Des questions sur votre sante ?</h2>
              <p className="text-sm text-textSecondary">Des medecins vous repondent gratuitement.</p>
            </div>
            <a className="btn-primary" href="/questions">Voir toutes les questions</a>
          </div>
          <div className="mt-6 grid gap-4">
            {questions.map((question) => (
              <QuestionCard key={question.id} {...question} />
            ))}
          </div>
        </div>
      </section>

      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: "DocPoc",
            url: "https://docpoc.ma",
            areaServed: "Maroc",
            description: "Marketplace marocaine de medecins et de rendez-vous en ligne."
          })
        }}
      />
    </main>
  );
}
