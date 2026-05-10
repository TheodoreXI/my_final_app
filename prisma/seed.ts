import { PrismaClient, Role, Specialty, Language, ConsultationType, AppointmentStatus, QuestionStatus } from "@prisma/client";

const prisma = new PrismaClient();

const doctors = [
  { firstName: "Youssef", lastName: "El Amrani", specialty: Specialty.CARDIOLOGIE, neighborhood: "Gauthier" },
  { firstName: "Amina", lastName: "Bennani", specialty: Specialty.DERMATOLOGIE, neighborhood: "Maarif" },
  { firstName: "Samir", lastName: "Kadiri", specialty: Specialty.PEDIATRIE, neighborhood: "Hay Hassani" },
  { firstName: "Salma", lastName: "El Fassi", specialty: Specialty.GYNECOLOGIE, neighborhood: "Bourgogne" },
  { firstName: "Omar", lastName: "Tahiri", specialty: Specialty.DENTISTERIE, neighborhood: "CIL" },
  { firstName: "Nadia", lastName: "Cherkaoui", specialty: Specialty.OPHTALMOLOGIE, neighborhood: "Ain Diab" },
  { firstName: "Karim", lastName: "Alaoui", specialty: Specialty.ORL, neighborhood: "Gauthier" },
  { firstName: "Hanae", lastName: "Zerouali", specialty: Specialty.NEUROLOGIE, neighborhood: "Maarif" },
  { firstName: "Mehdi", lastName: "Slaoui", specialty: Specialty.PSYCHIATRIE, neighborhood: "Hay Hassani" },
  { firstName: "Rania", lastName: "Kabbaj", specialty: Specialty.DIABETOLOGIE, neighborhood: "Bourgogne" }
];

const coords = [
  { lat: 33.5899, lng: -7.6290 },
  { lat: 33.5952, lng: -7.6401 },
  { lat: 33.5652, lng: -7.6624 },
  { lat: 33.6078, lng: -7.6361 },
  { lat: 33.5981, lng: -7.6549 },
  { lat: 33.5884, lng: -7.6587 },
  { lat: 33.6005, lng: -7.6222 },
  { lat: 33.5754, lng: -7.6405 },
  { lat: 33.5718, lng: -7.6269 },
  { lat: 33.5862, lng: -7.6468 }
];

const patientNames = [
  "Imane",
  "Sofiane",
  "Lamia",
  "Hicham",
  "Meryem"
];

async function main() {
  await prisma.notification.deleteMany();
  await prisma.medicationReminder.deleteMany();
  await prisma.medication.deleteMany();
  await prisma.prescription.deleteMany();
  await prisma.review.deleteMany();
  await prisma.answer.deleteMany();
  await prisma.question.deleteMany();
  await prisma.appointment.deleteMany();
  await prisma.availability.deleteMany();
  await prisma.doctorProfile.deleteMany();
  await prisma.user.deleteMany();

  const admins = await Promise.all(
    [1, 2, 3].map((idx) =>
      prisma.user.create({
        data: {
          email: `admin${idx}@docpoc.ma`,
          phone: `+2126000000${idx}`,
          role: Role.ADMIN,
          clerkId: `admin_${idx}`
        }
      })
    )
  );

  const patients = await Promise.all(
    patientNames.map((name, idx) =>
      prisma.user.create({
        data: {
          email: `${name.toLowerCase()}@docpoc.ma`,
          phone: `+2126111111${idx}`,
          role: Role.PATIENT,
          clerkId: `patient_${idx}`
        }
      })
    )
  );

  const doctorUsers = await Promise.all(
    Array.from({ length: 20 }).map(async (_, idx) => {
      const base = doctors[idx % doctors.length];
      return prisma.user.create({
        data: {
          email: `${base.firstName.toLowerCase()}.${base.lastName.toLowerCase().replace(" ", "")}${idx}@docpoc.ma`,
          phone: `+2126222222${idx}`,
          role: Role.DOCTOR,
          clerkId: `doctor_${idx}`
        }
      });
    })
  );

  const profiles = await Promise.all(
    doctorUsers.map((user, idx) => {
      const base = doctors[idx % doctors.length];
      const location = coords[idx % coords.length];
      const slug = `dr-${base.firstName.toLowerCase()}-${base.lastName.toLowerCase().replace(" ", "")}-${idx}`;
      const fee = 150 + (idx % 6) * 75;
      return prisma.doctorProfile.create({
        data: {
          userId: user.id,
          slug,
          firstName: base.firstName,
          lastName: base.lastName,
          nameAr: "",
          photo: "https://images.unsplash.com/photo-1537368910025-700350fe46c7",
          specialty: base.specialty,
          subSpecialties: ["Consultations generales", "Suivi chronique"],
          bio: "Medecin experimente a Casablanca, attentif a l'ecoute et au suivi.",
          bioAr: "",
          languages: [Language.FR, Language.AR, Language.DARIJA],
          consultationFee: fee,
          teleconsultFee: fee - 20,
          acceptsCNSS: idx % 2 === 0,
          acceptsCNOPS: idx % 3 === 0,
          mutuellesAccepted: ["CNSS", "CNOPS", "Wafa"],
          address: `${base.neighborhood}, Casablanca`,
          city: "Casablanca",
          lat: location.lat,
          lng: location.lng,
          phone: `+2126555555${idx}`,
          isVerified: idx % 3 !== 0,
          isActive: true,
          profileCompleteness: 80 + (idx % 20),
          availability: {
            create: [
              {
                dayOfWeek: 1,
                startTime: "09:00",
                endTime: "13:00",
                slotDurationMinutes: 20,
                consultationType: ConsultationType.BOTH
              },
              {
                dayOfWeek: 3,
                startTime: "14:00",
                endTime: "18:00",
                slotDurationMinutes: 20,
                consultationType: ConsultationType.BOTH
              }
            ]
          }
        }
      });
    })
  );

  const questions = await Promise.all(
    Array.from({ length: 10 }).map((_, idx) =>
      prisma.question.create({
        data: {
          body: `J'ai une douleur persistante numero ${idx + 1}, que faire ?`,
          specialty: doctors[idx % doctors.length].specialty,
          patientId: idx % 2 === 0 ? patients[idx % patients.length].id : null,
          status: QuestionStatus.OPEN,
          viewCount: 20 + idx * 3
        }
      })
    )
  );

  for (const profile of profiles) {
    const doctorUser = doctorUsers.find((user) => user.id === profile.userId);
    if (!doctorUser) continue;

    const reviewCount = 5 + (Math.floor(Math.random() * 10));
    for (let i = 0; i < reviewCount; i += 1) {
      const patient = patients[(i + profile.id.length) % patients.length];
      const startsAt = new Date();
      startsAt.setDate(startsAt.getDate() - (i + 1));
      const endsAt = new Date(startsAt.getTime() + 30 * 60000);

      const appointment = await prisma.appointment.create({
        data: {
          patientId: patient.id,
          doctorId: doctorUser.id,
          startsAt,
          endsAt,
          type: ConsultationType.IN_PERSON,
          status: AppointmentStatus.ATTENDED,
          reason: "Controle annuel"
        }
      });

      await prisma.review.create({
        data: {
          appointmentId: appointment.id,
          patientId: patient.id,
          doctorId: doctorUser.id,
          experienceAnswer: "Tres bonne prise en charge",
          rating: 3 + (i % 3),
          isVerified: true,
          isPublished: true,
          isFlagged: false
        }
      });
    }
  }

  for (let i = 0; i < 20; i += 1) {
    const question = questions[i % questions.length];
    const doctorUser = doctorUsers[i % doctorUsers.length];
    await prisma.answer.create({
      data: {
        questionId: question.id,
        doctorId: doctorUser.id,
        body: "Je recommande un examen clinique et un suivi avec un specialiste.",
        isPublished: true,
        bookingClickCount: 4 + i,
        profileVisitCount: 10 + i
      }
    });
  }

  await prisma.notification.createMany({
    data: [
      {
        userId: patients[0].id,
        type: "BOOKING_CONFIRMED",
        title: "Rendez-vous confirme",
        body: "Votre rendez-vous est confirme pour demain.",
        isRead: false
      },
      {
        userId: doctorUsers[0].id,
        type: "NEW_REVIEW",
        title: "Nouvel avis",
        body: "Un patient a laisse un avis.",
        isRead: false
      }
    ]
  });

  console.log("Seed termine", { admins: admins.length, patients: patients.length, doctors: doctorUsers.length });
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
