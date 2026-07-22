# TriQI+ — Plateforme Logistique Algérienne

> **TriQI+** est une marketplace logistique mobile-first connectant **expéditeurs** et **transporteurs** à travers les **69 wilayas** d'Algérie. Elle permet de publier, filtrer et matcher des demandes de livraison avec des trajets disponibles, de manière simple, rapide et sécurisée.

---

## 🎯 Fonctionnalités Clés

- 📝 **Publication & Gestion de posts** — Créer, modifier et supprimer des annonces d'expédition (clients) ou de trajet disponible (transporteurs)
- 🔍 **Filtrage avancé** — Par wilaya, commune, type de véhicule, plage de dates, poids et volume
- 🔐 **Authentification sécurisée** — Inscription, connexion, vérification par email, récupération de mot de passe avec OTP
- 📸 **Upload d'images** — Prise en charge de photos pour les annonces via Multer
- 👤 **Gestion de profil** — Onboarding complet et modification du profil utilisateur
- 📱 **Interface Mobile-First** — Design premium et responsive, optimisé pour une utilisation sur smartphone

---

## 🛠 Stack Technique

### Frontend (`TRIFRONT/`)
| Technologie | Rôle |
|---|---|
| **Next.js 16** + React 19 | Framework Frontend |
| **TypeScript** | Typage statique |
| **Tailwind CSS v4** | Styling utilitaire |
| **Lucide React** | Bibliothèque d'icônes |
| **date-fns** | Manipulation de dates |

### Backend (`TRIBACK/`)
| Technologie | Rôle |
|---|---|
| **Node.js** + Express.js | Serveur API REST |
| **Supabase** | Base de données PostgreSQL & Stockage fichiers |
| **JWT** (jsonwebtoken) | Authentification par token |
| **bcrypt** | Hachage des mots de passe |
| **Multer** | Gestion des uploads de fichiers |
| **Resend** | Envoi d'emails (OTP, vérification) |
| **date-fns** | Validation et manipulation de dates |

---

## 📐 Architecture du Projet

```text
TRIQI/
├── TRIFRONT/               # Application Next.js (Frontend)
│   └── src/
│       ├── app/            # Pages et layouts (App Router)
│       ├── components/     # Composants réutilisables
│       └── lib/            # Configuration & utilitaires clients
│
├── TRIBACK/                # API REST Express (Backend)
│   ├── routes/             # Définition des routes (auth, posts, storage, admin)
│   ├── controllers/        # Logique métier des endpoints
│   ├── middleware/         # Auth (JWT), gestion des erreurs, rate limiting
│   ├── models/             # Schémas et interactions avec Supabase
│   ├── services/           # Services partagés (email, stockage)
│   ├── config/             # Configuration (Supabase client, etc.)
│   └── server.js           # Point d'entrée du serveur
│
├── .gitignore              # Exclut node_modules, .env, .next, etc.
└── install-and-run.bat     # Script de lancement rapide (Windows)
```

---

## 🔗 Routes API Principales

| Méthode | Route | Description |
|---|---|---|
| `POST` | `/api/auth/register` | Inscription d'un utilisateur |
| `POST` | `/api/auth/verify-otp` | Vérification de l'email par OTP |
| `POST` | `/api/auth/login` | Connexion |
| `POST` | `/api/auth/forgot-password` | Demande de réinitialisation de mot de passe |
| `GET` | `/api/posts/client` | Lister les annonces clients (avec filtres) |
| `GET` | `/api/posts/shipper` | Lister les annonces transporteurs (avec filtres) |
| `POST` | `/api/posts/client` | Créer une annonce client _(authentifié)_ |
| `POST` | `/api/storage/upload` | Uploader une image _(authentifié)_ |

---

## 🚀 Installation & Lancement

### Prérequis
- [Node.js](https://nodejs.org/) (v18 ou supérieur)
- Un projet [Supabase](https://supabase.com/) avec le schéma SQL configuré (voir `TRIBACK/supabase-schema.sql`)
- Un compte [Resend](https://resend.com/) pour l'envoi d'emails

### 1. Cloner le dépôt

```bash
git clone https://github.com/aminesellal/triqi.git
cd triqi
```

### 2. Configurer le Backend

```bash
cd TRIBACK
npm install
```

Créez le fichier `.env` à partir de l'exemple :
```bash
copy .env.example .env
```
Remplissez les valeurs de votre projet Supabase, votre clé JWT et votre clé Resend dans ce fichier `.env`.

### 3. Configurer le Frontend

```bash
cd ../TRIFRONT
npm install
```

Créez le fichier `.env.local` à partir de l'exemple :
```bash
copy .env.example .env.local
```

### 4. Lancer l'application

**Option rapide (Windows) :** Double-cliquez sur `install-and-run.bat` à la racine du projet.

**Option manuelle (2 terminaux) :**

*Terminal 1 — Backend :*
```bash
cd TRIBACK
npm run dev
# Serveur disponible sur http://localhost:5000
```

*Terminal 2 — Frontend :*
```bash
cd TRIFRONT
npm run dev
# Application disponible sur http://localhost:3000
```

---

## 👨‍💻 Auteur

**Amine Sellal** — Développeur Full Stack
