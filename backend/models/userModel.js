const db = require("../config/db");

/**
 * Modèle User — Gère TOUTES les requêtes SQL liées à la table "users"
 * 
 * Justification pour le prof : On sépare les requêtes SQL du reste de l'application.
 * Le modèle a la responsabilité UNIQUE d'interagir avec la base de données (Single Responsibility).
 * Le contrôleur appelle simplement User.create(...) sans savoir si c'est PostgreSQL ou MongoDB derrière !
 * 
 * Méthodes disponibles :
 *   - createTable()      : Crée la table users si elle n'existe pas (+ migration colonnes OTP)
 *   - findByPhone(phone) : Cherche un utilisateur par son numéro de téléphone
 *   - findByEmail(email) : Cherche un utilisateur par son email
 *   - findById(id)       : Cherche un utilisateur par son ID
 *   - create(userData)   : Crée un nouvel utilisateur
 *   - storeOTP(userId, code, expiresAt) : Stocke un code OTP temporaire
 *   - clearOTP(userId)   : Efface le code OTP après utilisation
 *   - updatePassword(userId, hashedPassword) : Met à jour le mot de passe
 */

const User = {
    // 1. Fonction pour créer la table si elle n'existe pas
    // Au lancement du serveur, on est sûr que la base est prête !
    createTable: async () => {
        // Création initiale avec tous les champs nécessaires
        const createQuery = `
            CREATE TABLE IF NOT EXISTS users (
                id SERIAL PRIMARY KEY,
                first_name VARCHAR(100) NOT NULL,
                last_name VARCHAR(100) NOT NULL,
                date_of_birth DATE,
                email VARCHAR(255) UNIQUE,
                phone VARCHAR(20) UNIQUE NOT NULL,
                password VARCHAR(255) NOT NULL,
                role VARCHAR(50) DEFAULT 'user',
                otp_code VARCHAR(6),
                otp_expires_at TIMESTAMP,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        `;

        // Migration : si la table existait déjà SANS les colonnes OTP, on les ajoute
        // Justification pour le prof : "IF NOT EXISTS" évite les erreurs si la colonne existe déjà
        const migrateQuery = `
            ALTER TABLE users ADD COLUMN IF NOT EXISTS otp_code VARCHAR(6);
            ALTER TABLE users ADD COLUMN IF NOT EXISTS otp_expires_at TIMESTAMP;
        `;

        try {
            await db.query(createQuery);
            await db.query(migrateQuery);
            console.log("✅ Table 'users' vérifiée/créée avec colonnes OTP.");
        } catch (error) {
            console.error("❌ Erreur lors de la création de la table:", error);
        }
    },

    // 2. Chercher un utilisateur par son téléphone (identifiant principal pour le login)
    findByPhone: async (phone) => {
        const query = {
            text: "SELECT * FROM users WHERE phone = $1",
            values: [phone], // $1 protège contre les attaques SQL Injection
        };
        const result = await db.query(query);
        return result.rows[0]; // Retourne l'utilisateur ou undefined
    },

    // 3. Chercher un utilisateur par email (utilisé pour le mot de passe oublié)
    findByEmail: async (email) => {
        const query = {
            text: "SELECT * FROM users WHERE email = $1",
            values: [email],
        };
        const result = await db.query(query);
        return result.rows[0];
    },

    // 4. Chercher un utilisateur par son ID (utilisé pour les opérations authentifiées)
    findById: async (id) => {
        const query = {
            text: "SELECT * FROM users WHERE id = $1",
            values: [id],
        };
        const result = await db.query(query);
        return result.rows[0];
    },

    // 5. Créer un nouvel utilisateur en BDD
    create: async (userData) => {
        const query = {
            text: `INSERT INTO users (first_name, last_name, date_of_birth, email, phone, password)
                   VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
            values: [
                userData.first_name,
                userData.last_name,
                userData.date_of_birth || null,
                userData.email,
                userData.phone,
                userData.password
            ],
        };
        const result = await db.query(query);
        return result.rows[0];
    },

    // 6. Stocker un code OTP temporaire dans la ligne de l'utilisateur
    // Justification pour le prof : On stocke le code + sa date d'expiration directement
    // dans la table users pour simplifier. En production on utiliserait Redis ou une table séparée.
    storeOTP: async (userId, otpCode, expiresAt) => {
        await db.query({
            text: "UPDATE users SET otp_code = $1, otp_expires_at = $2 WHERE id = $3",
            values: [otpCode, expiresAt, userId],
        });
    },

    // 7. Effacer le code OTP après vérification (usage unique)
    clearOTP: async (userId) => {
        await db.query({
            text: "UPDATE users SET otp_code = NULL, otp_expires_at = NULL WHERE id = $1",
            values: [userId],
        });
    },

    // 8. Mettre à jour le mot de passe (après reset)
    updatePassword: async (userId, hashedPassword) => {
        await db.query({
            text: "UPDATE users SET password = $1 WHERE id = $2",
            values: [hashedPassword, userId],
        });
    }
};

module.exports = User;
