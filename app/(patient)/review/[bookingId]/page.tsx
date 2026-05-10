"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { StarRating } from "@/components/shared/StarRating";

const experiences = ["Tres bien", "Bien", "Correct", "Decevant", "Tres decevant"];

export default function ReviewFlowPage() {
  const [experience, setExperience] = useState<string | null>(null);
  const [rating, setRating] = useState(0);

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-md space-y-6">
        <h1 className="text-2xl font-semibold">Comment s'est passee votre consultation ?</h1>
        <div className="grid gap-2">
          {experiences.map((item) => (
            <button
              key={item}
              className={`rounded-input border px-4 py-3 text-left ${experience === item ? "border-primary bg-primary text-white" : "border-border bg-surface"}`}
              onClick={() => setExperience(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <div>
          <p className="text-sm font-medium">Votre note</p>
          <StarRating rating={rating} onChange={setRating} size={24} />
        </div>
        <textarea className="input h-24" placeholder="Partagez votre experience pour aider d'autres patients..." aria-label="Commentaire" />
        <Button>Envoyer mon avis</Button>
      </div>
    </main>
  );
}
