"use client";

import { useState } from "react";

type MedicationReminderProps = {
  name: string;
  dosage: string;
  time: string;
};

export function MedicationReminder({ name, dosage, time }: MedicationReminderProps) {
  const [done, setDone] = useState(false);

  return (
    <button
      onClick={() => setDone(!done)}
      className={`flex w-full items-center justify-between rounded-input border px-4 py-3 text-sm ${done ? "border-success bg-success/10" : "border-border bg-surface"}`}
      aria-label={`Marquer ${name} comme pris`}
    >
      <div>
        <p className="font-medium">{name}</p>
        <p className="text-xs text-textSecondary">{dosage}</p>
      </div>
      <span className="text-xs text-textMuted">{time}</span>
    </button>
  );
}
