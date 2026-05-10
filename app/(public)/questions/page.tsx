import type { Metadata } from "next";
import { QuestionCard } from "@/components/shared/QuestionCard";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: "Affliction Board - DocPoc",
  description: "Posez une question et recevez des reponses de medecins verifies.",
  openGraph: {
    title: "Affliction Board - DocPoc",
    description: "Posez une question et recevez des reponses de medecins verifies."
  }
};

const questions = [
  { id: "1", body: "Douleurs abdominales depuis 3 jours, que faire ?", specialty: "Gastro", timeAgo: "Il y a 2h", viewCount: 120, answerCount: 2 },
  { id: "2", body: "Boutons persistants sur le visage", specialty: "Dermatologie", timeAgo: "Il y a 4h", viewCount: 90, answerCount: 0 },
  { id: "3", body: "Essoufflement apres effort", specialty: "Cardiologie", timeAgo: "Il y a 1j", viewCount: 220, answerCount: 4 }
];

export default function QuestionsPage() {
  return (
    <main className="container py-8">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Affliction Board</h1>
          <p className="text-sm text-textSecondary">Des medecins repondent gratuitement a vos questions.</p>
        </div>
        <Button>Poser une question</Button>
      </div>

      <div className="mt-6 flex flex-wrap gap-2">
        {["Tous", "Cardiologie", "Dermatologie", "Pediatrie"].map((tab) => (
          <Button key={tab} variant="outline">{tab}</Button>
        ))}
      </div>

      <div className="mt-6 grid gap-4">
        {questions.map((question) => (
          <QuestionCard key={question.id} {...question} />
        ))}
      </div>

      <Card className="mt-8 p-4">
        <h2 className="text-sm font-medium">Poser une question</h2>
        <div className="mt-4 space-y-3">
          <textarea className="input h-28" placeholder="Decrivez votre situation..." aria-label="Question" />
          <select className="input" aria-label="Specialite">
            <option>Specialite (optionnel)</option>
            <option>Cardiologie</option>
            <option>Dermatologie</option>
          </select>
          <div className="flex items-center gap-2 text-xs text-textSecondary">
            <input type="checkbox" defaultChecked />
            <span>Publier en anonyme</span>
          </div>
          <div className="flex items-center gap-2 text-xs text-textSecondary">
            <input type="checkbox" defaultChecked />
            <span>Je comprends que les reponses sont des orientations, pas des diagnostics medicaux.</span>
          </div>
          <Button>Soumettre</Button>
        </div>
      </Card>
    </main>
  );
}
