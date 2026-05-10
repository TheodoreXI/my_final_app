import { Card } from "@/components/ui/Card";

type StatCardProps = {
  label: string;
  value: string;
  helper?: string;
};

export function StatCard({ label, value, helper }: StatCardProps) {
  return (
    <Card className="p-4">
      <p className="text-xs text-textMuted">{label}</p>
      <p className="mt-2 text-2xl font-semibold">{value}</p>
      {helper ? <p className="text-xs text-textSecondary">{helper}</p> : null}
    </Card>
  );
}
