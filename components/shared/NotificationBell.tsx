"use client";

import { useState } from "react";
import { Bell } from "lucide-react";
import { Card } from "@/components/ui/Card";

const notifications = [
  { id: 1, title: "Rendez-vous confirme", body: "Votre rendez-vous est confirme pour demain." },
  { id: 2, title: "Nouvel avis", body: "Un patient a laisse un avis." }
];

export function NotificationBell() {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        aria-label="Notifications"
        className="relative rounded-button border border-border bg-surface p-2"
        onClick={() => setOpen(!open)}
      >
        <Bell size={18} />
        <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-danger" />
      </button>
      {open ? (
        <Card className="absolute right-0 mt-3 w-72 p-3 shadow-dropdown">
          <p className="text-sm font-medium">Notifications</p>
          <div className="mt-3 space-y-3">
            {notifications.map((item) => (
              <div key={item.id} className="rounded-input border border-border p-2 text-xs text-textSecondary">
                <p className="font-medium text-textPrimary">{item.title}</p>
                <p>{item.body}</p>
              </div>
            ))}
          </div>
        </Card>
      ) : null}
    </div>
  );
}
