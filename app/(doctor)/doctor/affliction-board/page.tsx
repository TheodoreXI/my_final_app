import { QuestionCard } from "@/components/shared/QuestionCard";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

const questions = [
  { id: "1", body: "Essoufflement apres effort", specialty: "Cardiologie", timeAgo: "Il y a 1h", viewCount: 180, answerCount: 0 },
  { id: "2", body: "Palpitations nocturnes", specialty: "Cardiologie", timeAgo: "Il y a 3h", viewCount: 90, answerCount: 0 }
];

export default function DoctorAfflictionBoardPage() {
  return (
    <main className="container py-8">
      <h1 className="text-2xl font-semibold">Affliction Board</h1>
      <div className="mt-6 grid gap-4">
        {questions.map((question) => (
          <QuestionCard key={question.id} {...question} />
        ))}
      </div>
      <Card className="mt-6 p-4">
        <h2 className="text-sm font-medium">Reponse rapide</h2>
        <textarea className="input mt-3 h-24" placeholder="Votre reponse..." aria-label="Reponse" />
        <div className="mt-3 flex items-center gap-2 text-xs text-textSecondary">
          <input type="checkbox" />
          <span>Je confirme que cette reponse est une orientation generale.</span>
        </div>
        <Button className="mt-3">Publier</Button>
      </Card>
    </main>
  );
}
