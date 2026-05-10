"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";

type DayAvailability = {
  day: string;
  slots: string[];
};

export function AvailabilityEditor() {
  const [days, setDays] = useState<DayAvailability[]>([
    { day: "Lundi", slots: ["09:00-13:00"] },
    { day: "Mardi", slots: ["14:00-18:00"] },
    { day: "Mercredi", slots: ["09:00-12:00"] }
  ]);

  const addSlot = (index: number) => {
    const updated = [...days];
    updated[index].slots.push("10:00-12:00");
    setDays(updated);
  };

  return (
    <div className="space-y-4">
      {days.map((day, index) => (
        <div key={day.day} className="card p-4">
          <div className="flex items-center justify-between">
            <p className="font-medium">{day.day}</p>
            <Button variant="outline" onClick={() => addSlot(index)}>
              Ajouter un creneau
            </Button>
          </div>
          <div className="mt-3 flex flex-wrap gap-2 text-sm text-textSecondary">
            {day.slots.map((slot, slotIndex) => (
              <span key={`${day.day}-${slotIndex}`} className="badge">{slot}</span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
