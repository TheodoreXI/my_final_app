import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";

type QuestionCardProps = {
  id: string;
  body: string;
  specialty?: string | null;
  timeAgo: string;
  viewCount: number;
  answerCount: number;
};

export function QuestionCard({ id, body, specialty, timeAgo, viewCount, answerCount }: QuestionCardProps) {
  return (
    <Card className="p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-2">
          <Link href={`/questions/${id}`} className="text-base font-medium">
            {body}
          </Link>
          <div className="flex items-center gap-3 text-xs text-textMuted">
            <span>{timeAgo}</span>
            <span>{viewCount} vues</span>
            <span>{answerCount} reponses</span>
          </div>
        </div>
        {specialty ? <Badge>{specialty}</Badge> : null}
      </div>
      {answerCount === 0 ? <Badge className="mt-3 text-warning">Sans reponse</Badge> : null}
    </Card>
  );
}
