"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";

type Slot = { label: string; value: string; isAvailable: boolean };

type BookingSlotPickerProps = {
  days: { label: string; date: string; slots: Slot[] }[];
  onSelect: (slot: Slot) => void;
};

export function BookingSlotPicker({ days, onSelect }: BookingSlotPickerProps) {
  const [activeDay, setActiveDay] = useState(days[0]);

  return (
    <div className="space-y-4">
      <div className="flex gap-2 overflow-x-auto pb-2">
        {days.map((day) => (
          <button
            key={day.date}
            className={`rounded-pill border px-4 py-2 text-sm ${activeDay.date === day.date ? "border-primary bg-primary text-white" : "border-border bg-surface"}`}
            onClick={() => setActiveDay(day)}
          >
            {day.label}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-3 gap-2">
        {activeDay.slots.map((slot) => (
          <Button
            key={slot.value}
            variant={slot.isAvailable ? "outline" : "outline"}
            disabled={!slot.isAvailable}
            className={slot.isAvailable ? "" : "opacity-50"}
            onClick={() => onSelect(slot)}
          >
            {slot.label}
          </Button>
        ))}
      </div>
    </div>
  );
}
