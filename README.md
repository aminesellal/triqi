# 🚀 TriQI+ — Projet Logistique & Livraison

Bienvenue sur le dépôt du projet TriQI+ ! Ce projet est composé d'une application frontend (Next.js) et d'un backend (Express.js) relié à une base de données PostgreSQL. 

L'interface est conçue en "mobile-first" (à tester en vue mobile idéalement).

---

## 🛠️ Prérequis

Avant de commencer, assurez-vous d'avoir installé sur votre machine :
- **Node.js** (v18 ou supérieur)
- **PostgreSQL** (pour la base de données locale)
- **Git**

---

## ⚙️ Étape 1 : Installation et configuration du Backend

1. Ouvrez un terminal et placez-vous dans le dossier backend :
   ```bash
   cd backend
   ```
2. Installez les dépendances :
   ```bash
   npm install
   ```
3. Configurez les variables d'environnement :
   - Dupliquez le fichier `.env.example` et renommez-le en `.env`.
   - Modifiez vos identifiants PostgreSQL dans le fichier `.env` si votre base de données locale a un nom d'utilisateur ou mot de passe différent.
   
4. Configurez la Base de Données :
   Lancez PostgreSQL sur votre machine (ex: via pgAdmin ou le terminal) et créez une base de données vide nommée `triqi_db` :
   ```sql
   CREATE DATABASE triqi_db;
   ```
   *(Note : les tables de la base de données seront créées automatiquement au démarrage du serveur !)*

5. Lancez le serveur backend de développement :
   ```bash
   npm run dev
   ```
   ✅ Le serveur devrait être accessible sur `http://localhost:5000`

---

## 📱 Étape 2 : Installation et lancement du Frontend

1. Ouvrez **un nouveau terminal** (laissez le backend tourner) et placez-vous dans le dossier frontend :
   ```bash
   cd frontend
   ```
2. Installez les dépendances :
   ```bash
   npm install
   ```
3. Lancez l'application Next.js de développement :
   ```bash
   npm run dev
   ```
4. Ouvrez votre navigateur sur **[http://localhost:3000](http://localhost:3000)**. 
   *(💡 Appuyez sur `F12` et activez la vue Mobile Device pour voir le design exact de l'application !)*

---

## 🔑 Fonctionnement de l'envoi d'emails (Code OTP)

Le projet intègre une simulation de mot de passe oublié via envoi d'emails par **Resend**.

1. **Option A (Sans config, pour valider) :** Laissez le champ `RESEND_API_KEY` vide dans le `.env`. Le code de vérification à 6 chiffres s'affichera directement dans la console de votre terminal backend.
2. **Option B (Pour tester l'email) :** Créez un compte gratuit sur [resend.com](https://resend.com), récupérez une clé API, et ajoutez-la dans `RESEND_API_KEY` dans le fichier `.env`. *Attention : avec le plan gratuit, l'email ne peut être envoyé qu'à l'adresse mail de création du compte Resend.*

---

## 📁 Structure du projet

- `/backend/` : Serveur API. Logique d'authentification (MVC), JWT, Base de données.
- `/frontend/` : Application Web React/Next.js. 
- `PROJECT_CONTEXT.md` : Document racine expliquant les choix techniques, les étapes, et la logique globale de conception.
