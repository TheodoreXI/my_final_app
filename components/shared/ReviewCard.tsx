import { Card } from "@/components/ui/Card";
import { StarRating } from "@/components/shared/StarRating";

type ReviewCardProps = {
  rating: number;
  patientName: string;
  body: string;
  date: string;
  reply?: string | null;
};

export function ReviewCard({ rating, patientName, body, date, reply }: ReviewCardProps) {
  return (
    <Card className="space-y-3 p-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="font-medium">{patientName}</p>
          <p className="text-xs text-textMuted">{date}</p>
        </div>
        <StarRating rating={rating} />
      </div>
      <p className="text-sm text-textSecondary">{body}</p>
      {reply ? (
        <div className="rounded-input border border-border bg-background p-3 text-sm">
          <p className="font-medium text-textPrimary">Reponse du medecin</p>
          <p className="text-textSecondary">{reply}</p>
        </div>
      ) : null}
    </Card>
  );
}
