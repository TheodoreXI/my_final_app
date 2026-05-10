import type { Metadata } from "next";
import { DoctorCard } from "@/components/shared/DoctorCard";
import { Card } from "@/components/ui/Card";

export function generateMetadata({ searchParams }: { searchParams?: { specialty?: string; city?: string } }): Metadata {
  const specialty = searchParams?.specialty ? `${searchParams.specialty}s` : "Medecins";
  const city = searchParams?.city ?? "Casablanca";
  const title = `${specialty} a ${city} - DocPoc`;
  const description = `Trouvez ${specialty.toLowerCase()} a ${city} et reservez en ligne.`;

  return {
    title,
    description,
    alternates: { canonical: `https://docpoc.ma/search?city=${encodeURIComponent(city)}` },
    openGraph: { title, description }
  };
}

const doctors = [
  {
    slug: "dr-youssef-el-amrani-1",
    name: "Dr. Youssef El Amrani",
    specialty: "Cardiologie",
    rating: 4,
    reviewCount: 52,
    fee: 450,
    distance: "2.1 km",
    nextSlot: "Aujourd'hui 17:40",
    mutuelles: ["CNSS", "CNOPS"],
    photoUrl: "https://images.unsplash.com/photo-1537368910025-700350fe46c7"
  },
  {
    slug: "dr-amina-bennani-2",
    name: "Dr. Amina Bennani",
    specialty: "Dermatologie",
    rating: 5,
    reviewCount: 78,
    fee: 380,
    distance: "3.4 km",
    nextSlot: "Demain 10:20",
    mutuelles: ["CNSS", "Wafa"],
    photoUrl: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1"
  }
];

export default function SearchPage() {
  return (
    <main className="container grid gap-6 py-8 lg:grid-cols-[280px_1fr]">
      <aside className="card h-fit p-4 lg:sticky lg:top-6">
        <h2 className="text-sm font-medium">Filtres</h2>
        <div className="mt-4 space-y-3 text-sm">
          <select className="input" aria-label="Specialite">
            <option>Specialite</option>
            <option>Cardiologie</option>
            <option>Dermatologie</option>
            <option>Pediatrie</option>
          </select>
          <select className="input" aria-label="Ville">
            <option>Casablanca</option>
            <option>Rabat</option>
            <option>Marrakech</option>
            <option>Fes</option>
            <option>Tanger</option>
          </select>
          <select className="input" aria-label="Distance">
            <option>1 km</option>
            <option>2 km</option>
            <option>5 km</option>
            <option>10 km</option>
            <option>Sans limite</option>
          </select>
          <label className="text-xs text-textMuted">Tarif</label>
          <input type="range" min="0" max="1000" className="w-full" aria-label="Tarif" />
          <select className="input" aria-label="Note minimum">
            <option>Note minimum</option>
            <option>1+</option>
            <option>2+</option>
            <option>3+</option>
            <option>4+</option>
            <option>5</option>
          </select>
          <div className="space-y-2">
            <label className="text-xs text-textMuted">Assurances</label>
            <div className="flex items-center gap-2">
              <input id="cnss" type="checkbox" />
              <label htmlFor="cnss">CNSS</label>
            </div>
            <div className="flex items-center gap-2">
              <input id="cnops" type="checkbox" />
              <label htmlFor="cnops">CNOPS</label>
            </div>
          </div>
          <select className="input" aria-label="Langue">
            <option>Francais</option>
            <option>Arabe</option>
            <option>Darija</option>
            <option>Amazigh</option>
          </select>
          <div className="flex items-center justify-between">
            <label>Disponible aujourd'hui</label>
            <input type="checkbox" aria-label="Disponible aujourd'hui" />
          </div>
          <div className="flex items-center justify-between">
            <label>Teleconsultation</label>
            <input type="checkbox" aria-label="Teleconsultation" />
          </div>
        </div>
      </aside>

      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-semibold">Medecins a Casablanca</h1>
          <div className="flex items-center gap-2">
            <button className="btn-outline" aria-label="Basculer la carte">Carte</button>
            <select className="input max-w-[220px]" aria-label="Trier">
              <option>Pertinence</option>
              <option>Distance</option>
              <option>Tarif croissant</option>
              <option>Note</option>
            </select>
          </div>
        </div>
        <div className="grid gap-4">
          {doctors.map((doctor) => (
            <DoctorCard key={doctor.slug} {...doctor} />
          ))}
        </div>
        <Card className="p-4">
          <p className="text-sm font-medium">Carte</p>
          <div className="mt-3 h-64 rounded-input border border-border bg-gradient-to-br from-blue-50 to-green-50" />
        </Card>
      </section>
    </main>
  );
}
