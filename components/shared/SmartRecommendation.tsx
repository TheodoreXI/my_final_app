import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { StarRating } from "@/components/shared/StarRating";
import { formatCurrency } from "@/lib/utils";

type SmartRecommendationProps = {
  originalName: string;
  alternative: {
    name: string;
    slug: string;
    rating: number;
    fee: number;
    distance: string;
    nextSlot: string;
    photoUrl: string;
  };
};

export function SmartRecommendation({ originalName, alternative }: SmartRecommendationProps) {
  return (
    <Card className="space-y-3 p-4">
      <p className="text-sm font-medium text-textSecondary">Avant de confirmer</p>
      <p className="text-base font-semibold">Un medecin similaire disponible pres de vous</p>
      <div className="flex items-center gap-3">
        <Image src={alternative.photoUrl} alt={`Photo de ${alternative.name}`} width={56} height={56} className="rounded-full" />
        <div>
          <p className="font-medium">{alternative.name}</p>
          <div className="flex items-center gap-2 text-sm">
            <StarRating rating={alternative.rating} />
            <span className="text-textSecondary">{formatCurrency(alternative.fee)}</span>
          </div>
          <p className="text-xs text-textMuted">{alternative.distance} - {alternative.nextSlot}</p>
        </div>
      </div>
      <div className="flex flex-col gap-2 sm:flex-row">
        <Button variant="outline">Continuer avec Dr. {originalName}</Button>
        <Link href={`/doctor/${alternative.slug}`} className="btn-primary">
          Voir Dr. {alternative.name}
        </Link>
      </div>
    </Card>
  );
}
