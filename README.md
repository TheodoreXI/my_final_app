# DocPoc

DocPoc est une marketplace marocaine de recherche et de prise de rendez-vous medical. Elle combine la decouverte de medecins, la prise de rendez-vous, les avis verifies et un espace de questions-reponses.

## Fonctionnalites

- Recherche de medecins avec filtres et carte
- Profils medecins optimises pour la conversion
- Prise de rendez-vous avec verrouillage de creneaux
- Affliction Board (questions-reponses)
- E-ordonnances avec validation admin et QR code
- Notifications SMS et email
- Espaces patient, medecin et admin

## Stack

- Next.js 14 (App Router, TypeScript)
- Tailwind CSS
- PostgreSQL + Prisma
- Auth Clerk (email + OTP)
- Google Maps
- Twilio, Resend
- Uploadthing
- Realtime (Pusher)

## Demarrage rapide

1. Installer les dependances

```bash
npm install
```

2. Copier les variables d'environnement

```bash
cp .env.example .env
```

3. Lancer Prisma

```bash
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
```

4. Lancer le serveur

```bash
npm run dev
```

## Variables d'environnement

Toutes les variables requises sont decrites dans `.env.example`.

## Architecture

- `app/` pages et routes App Router
- `components/` composants reutilisables
- `lib/` services et helpers
- `prisma/` schema et seed

## Notes

Les pages publiques et les pages protegees sont separees par groupes de routes. Les validations serveur sont faites avec Zod et les acces sont controles par Clerk + roles.
