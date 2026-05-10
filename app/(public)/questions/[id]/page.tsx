import type { Metadata } from "next";
import { AnswerCard } from "@/components/shared/AnswerCard";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

const questionBody = "Boutons persistants sur le visage";

export function generateMetadata(): Metadata {
  const title = `${questionBody} - DocPoc`;
  const description = questionBody;
  return {
    title,
    description,
    alternates: { canonical: "https://docpoc.ma/questions/1" },
    openGraph: { title, description }
  };
}

const answers = [
  {
    doctorName: "Dr. Amina Bennani",
    specialty: "Dermatologie",
    photoUrl: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1",
    body: "Je recommande un examen clinique et un suivi pour eliminer une cause allergique.",
    doctorSlug: "dr-amina-bennani-2"
  }
];

export default function QuestionDetailPage() {
  return (
    <main className="container py-8">
      <h1 className="text-2xl font-semibold">{questionBody}</h1>
      <p className="mt-2 text-sm text-textSecondary">120 vues • 1 reponse</p>

      <section className="mt-6 space-y-4">
        {answers.map((answer) => (
          <AnswerCard key={answer.doctorName} {...answer} />
        ))}
      </section>

      <Card className="mt-8 p-4">
        <h2 className="text-sm font-medium">Repondre en tant que medecin</h2>
        <div className="mt-4 space-y-3">
          <textarea className="input h-28" placeholder="Votre reponse (min 400 caracteres)..." aria-label="Reponse" />
          <div className="flex items-center gap-2 text-xs text-textSecondary">
            <input type="checkbox" />
            <span>Je confirme que cette reponse est une orientation generale.</span>
          </div>
          <p className="text-xs text-textMuted">La reponse publiee inclut un disclaimer medical obligatoire.</p>
          <Button>Publier</Button>
        </div>
      </Card>

      <script
        type="application/ld+json"
        suppressHydrationWarning
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "QAPage",
            mainEntity: {
              "@type": "Question",
              name: questionBody,
              text: questionBody,
              answerCount: 1
            }
          })
        }}
      />
    </main>
  );
}
