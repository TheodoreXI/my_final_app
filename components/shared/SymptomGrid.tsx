import Link from "next/link";
import { HeartPulse, Bone, Smile, Eye, Ear, Baby, Brain, Leaf, Activity, Stethoscope, Droplet, Pill, Droplets, ShieldPlus, HelpCircle } from "lucide-react";

const symptoms = [
  { label: "Coeur", icon: HeartPulse, slug: "coeur" },
  { label: "Dos", icon: Bone, slug: "dos" },
  { label: "Peau", icon: Leaf, slug: "peau" },
  { label: "Enfant", icon: Baby, slug: "enfant" },
  { label: "Dents", icon: Smile, slug: "dents" },
  { label: "Yeux", icon: Eye, slug: "yeux" },
  { label: "ORL", icon: Ear, slug: "orl" },
  { label: "Femme", icon: ShieldPlus, slug: "femme" },
  { label: "Mental", icon: Brain, slug: "mental" },
  { label: "Digestif", icon: Pill, slug: "digestif" },
  { label: "Os & Articulations", icon: Bone, slug: "os" },
  { label: "Neurologie", icon: Activity, slug: "neurologie" },
  { label: "Diabete", icon: Droplet, slug: "diabete" },
  { label: "Poumons", icon: Stethoscope, slug: "poumons" },
  { label: "Urinaire", icon: Droplets, slug: "urinaire" },
  { label: "Autre", icon: HelpCircle, slug: "autre" }
];

export function SymptomGrid() {
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
      {symptoms.map((symptom) => {
        const Icon = symptom.icon;
        return (
          <Link
            key={symptom.slug}
            href={`/search?concern=${symptom.slug}`}
            className="card flex items-center gap-3 p-3 transition-all duration-150 hover:border-primary"
          >
            <Icon className="text-primary" size={20} />
            <span className="text-sm font-medium">{symptom.label}</span>
          </Link>
        );
      })}
    </div>
  );
}
