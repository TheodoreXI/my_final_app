import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { StarRating } from "@/components/shared/StarRating";
import { formatCurrency } from "@/lib/utils";

type DoctorCardProps = {
  slug: string;
  name: string;
  specialty: string;
  rating: number;
  reviewCount: number;
  fee: number;
  distance: string;
  nextSlot: string;
  mutuelles: string[];
  photoUrl: string;
};

export function DoctorCard(props: DoctorCardProps) {
  return (
    <Card className="p-4">
      <div className="flex flex-col gap-4 md:flex-row">
        <div className="flex items-center gap-4">
          <Image
            src={props.photoUrl}
            alt={`Photo de ${props.name}`}
            width={72}
            height={72}
            className="h-16 w-16 rounded-full object-cover"
          />
          <div>
            <p className="text-lg font-semibold">{props.name}</p>
            <p className="text-sm text-textSecondary">{props.specialty}</p>
            <div className="mt-2 flex items-center gap-2 text-sm">
              <StarRating rating={props.rating} />
              <span className="text-textSecondary">({props.reviewCount})</span>
            </div>
          </div>
        </div>
        <div className="flex flex-1 flex-col gap-2 md:items-end">
          <p className="text-sm text-textSecondary">A partir de {formatCurrency(props.fee)}</p>
          <p className="text-sm text-textSecondary">{props.distance} - {props.nextSlot}</p>
          <div className="flex flex-wrap gap-2">
            {props.mutuelles.map((mutuelle) => (
              <Badge key={mutuelle}>{mutuelle}</Badge>
            ))}
          </div>
          <Link href={`/doctor/${props.slug}`} className="btn-primary">
            Prendre RDV
          </Link>
        </div>
      </div>
    </Card>
  );
}
