import { Card } from "@/components/ui/Card";

const bookings = [
  { id: "bk1", doctor: "Dr. Amina Bennani", date: "12 mai", time: "10:20", status: "Confirme" },
  { id: "bk2", doctor: "Dr. Samir Kadiri", date: "18 mai", time: "14:00", status: "En attente" }
];

export default function BookingsPage() {
  return (
    <main className="container py-8">
      <h1 className="text-2xl font-semibold">Mes rendez-vous</h1>
      <div className="mt-6 grid gap-4">
        {bookings.map((booking) => (
          <Card key={booking.id} className="p-4">
            <p className="font-medium">{booking.doctor}</p>
            <p className="text-sm text-textSecondary">{booking.date} - {booking.time}</p>
            <p className="mt-2 text-xs text-textMuted">{booking.status}</p>
          </Card>
        ))}
      </div>
    </main>
  );
}
