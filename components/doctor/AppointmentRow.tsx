import { Badge } from "@/components/ui/Badge";

type AppointmentRowProps = {
  time: string;
  patient: string;
  reason: string;
  status: "Confirme" | "En attente" | "No-show";
};

export function AppointmentRow({ time, patient, reason, status }: AppointmentRowProps) {
  const statusColor = status === "Confirme" ? "text-success" : status === "No-show" ? "text-danger" : "text-warning";
  return (
    <div className="flex items-center justify-between border-b border-border py-3 text-sm">
      <div>
        <p className="font-medium">{time} - {patient}</p>
        <p className="text-textSecondary">{reason}</p>
      </div>
      <Badge className={statusColor}>{status}</Badge>
    </div>
  );
}
