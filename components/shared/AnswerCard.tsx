import Image from "next/image";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

type AnswerCardProps = {
  doctorName: string;
  specialty: string;
  photoUrl: string;
  body: string;
  doctorSlug: string;
};

export function AnswerCard({ doctorName, specialty, photoUrl, body, doctorSlug }: AnswerCardProps) {
  return (
    <Card className="p-4">
      <div className="flex items-start gap-4">
        <Image src={photoUrl} alt={`Photo de ${doctorName}`} width={48} height={48} className="rounded-full" />
        <div className="flex-1">
          <p className="font-medium">{doctorName}</p>
          <p className="text-sm text-textSecondary">{specialty}</p>
          <p className="mt-2 text-sm text-textSecondary">{body}</p>
        </div>
        <Link href={`/doctor/${doctorSlug}`} className="btn-primary">
          Prendre RDV
        </Link>
      </div>
    </Card>
  );
}
