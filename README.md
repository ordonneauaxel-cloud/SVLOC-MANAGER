# SV LOC Manager — V0.1

Logiciel de gestion de parc matériel BTP pour **Sud Vienne Location (SV LOC)**.

Domaine cible : `app.svloc.fr`

## Stack

- Next.js 14 (App Router) + TypeScript
- Tailwind CSS
- Prisma + PostgreSQL (via Docker)
- lucide-react
- Authentification par session (cookie httpOnly signé, mot de passe hashé avec bcrypt)

## Fonctionnalités de la V0.1

- Connexion `admin` / `admin123`
- Dashboard avec statistiques réelles (machines, clients) + indicateurs provisoires (devis, factures, CA)
- Parc matériel : liste, recherche, filtres (statut / catégorie), création, modification, suppression, fiche détaillée
- Clients : liste, recherche, création, modification, suppression, fiche détaillée
- Modules à venir (Planning, Devis, Factures, Atelier, Financements, Rentabilité, Paramètres) : pages "Module à venir"

## Installation

### 1. Prérequis

- Node.js 18+
- Docker Desktop

### 2. Installer les dépendances

```bash
npm install
```

### 3. Configurer l'environnement

Un fichier `.env` est déjà fourni pour le développement local. Si besoin, dupliquez `.env.example` :

```bash
cp .env.example .env
```

### 4. Lancer PostgreSQL

```bash
docker compose up -d
```

### 5. Appliquer les migrations Prisma

```bash
npx prisma migrate dev
```

### 6. Peupler la base avec les données de démonstration

```bash
npx prisma db seed
```

Cela crée :
- un utilisateur admin (`admin` / `admin123`, mot de passe hashé avec bcrypt)
- 6 machines de démonstration
- 5 clients de démonstration

### 7. Lancer l'application

```bash
npm run dev
```

L'application est accessible sur [http://localhost:3000](http://localhost:3000).

## Connexion

- Utilisateur : `admin`
- Mot de passe : `admin123`

## Structure du projet

```txt
SVLOC-MANAGER/
├── app/
│   ├── login/                 # Page de connexion
│   ├── (app)/                 # Zone applicative protégée (sidebar + topbar)
│   │   ├── layout.tsx          # Vérifie la session, affiche Sidebar/Topbar
│   │   ├── dashboard/
│   │   ├── machines/           # Parc matériel (liste, new, [id], [id]/edit)
│   │   ├── clients/            # Clients (liste, new, [id], [id]/edit)
│   │   └── planning|devis|factures|atelier|financements|rentabilite|parametres/
│   ├── layout.tsx              # Layout racine
│   ├── page.tsx                # Redirection / vers /login ou /dashboard
│   └── globals.css
├── components/
├── lib/
│   ├── prisma.ts
│   ├── auth.ts
│   └── utils.ts
├── prisma/
│   ├── schema.prisma
│   └── seed.ts
├── docker-compose.yml
└── .env.example
```

Note : les pages protégées sont regroupées dans `app/(app)/` (route group Next.js). Cela ne change pas les URLs (`/dashboard`, `/machines`, `/clients`, ...) mais permet de mutualiser la vérification de session et l'affichage de la sidebar/topbar sans dupliquer ce code dans chaque page.

## Modèle de données

Modèles actifs en V0.1 : `User`, `Machine`, `Client`.

Modèles préparés pour la suite (avec relations Prisma vers `Machine`/`Client`) : `Quote`, `Invoice`, `Rental`, `Financing`, `Maintenance`, `Damage`.

Règles de modélisation :
- `MachineStatus` et `MachineCategory` sont des enums Prisma (pas de texte libre).
- Les champs monétaires (prix d'achat, tarifs, remise) sont en type `Decimal`.
- Le mot de passe utilisateur est hashé avec bcrypt, jamais stocké en clair.

## Commandes utiles

```bash
npx prisma studio       # Explorer la base de données
npx prisma migrate dev  # Créer/appliquer une migration
npx prisma db seed      # Rejouer le seed
docker compose down     # Arrêter PostgreSQL
```
