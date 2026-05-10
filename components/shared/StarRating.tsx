"use client";

import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

type StarRatingProps = {
  rating: number;
  onChange?: (rating: number) => void;
  size?: number;
  label?: string;
};

export function StarRating({ rating, onChange, size = 18, label }: StarRatingProps) {
  return (
    <div className="flex items-center gap-1" aria-label={label ?? `Note ${rating} sur 5`}>
      {Array.from({ length: 5 }).map((_, index) => {
        const value = index + 1;
        return (
          <button
            type="button"
            key={value}
            className={cn("transition-all duration-150", onChange ? "cursor-pointer" : "cursor-default")}
            onClick={onChange ? () => onChange(value) : undefined}
            aria-label={`Donner ${value} etoiles`}
          >
            <Star
              size={size}
              className={cn(value <= rating ? "fill-warning text-warning" : "text-border")}
            />
          </button>
        );
      })}
    </div>
  );
}
