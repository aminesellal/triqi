/**
 * Contrôleur d'Authentification (Auth Controller)
 * 
 * Justification pour le prof : C'est ici que vit la "Logique Métier" (Business Logic).
 * Si demain on change la route (l'URL), la logique reste intacte ici.
 * Si demain on change la base de données, la logique reste intacte tant qu'on appelle la BDD correctement.
 * 
 * Fonctions disponibles :
 *   1. register       — Inscription d'un nouvel utilisateur
 *   2. login          — Connexion avec téléphone + mot de passe
 *   3. forgotPassword — Envoi d'un code OTP par email (via Resend)
 *   4. verifyOTP      — Vérification du code OTP saisi
 *   5. resetPassword  — Réinitialisation du mot de passe avec un token temporaire
 */

const bcrypt = require("bcrypt");       // Pour crypter les mots de passe
const jwt = require("jsonwebtoken");    // Pour générer le "badge" (token) utilisateur
const User = require("../models/userModel");

// ---- Configuration Resend (Service d'envoi d'emails) ----
// Justification pour le prof : On utilise Resend (gratuit, 100 emails/jour) pour envoyer
// les codes OTP par email. Si la clé API n'est pas configurée, le code s'affiche dans la console.
let resend = null;
try {
    const { Resend } = require("resend");
    if (process.env.RESEND_API_KEY) {
        resend = new Resend(process.env.RESEND_API_KEY);
        console.log("📧 Resend configuré pour l'envoi d'emails.");
    }
} catch (e) {
    // Resend n'est pas installé ou pas configuré
}

if (!resend) {
    console.log("⚠️  Resend non configuré — les codes OTP seront affichés dans la console.");
}

// Helper : Générer un code OTP à 6 chiffres aléatoires
const generateOTP = () => {
    return Math.floor(100000 + Math.random() * 900000).toString();
};


// ═══════════════════════════════════════════════════════════════
// 1. INSCRIPTION (Sign Up)
// ═══════════════════════════════════════════════════════════════
const register = async (req, res) => {
    try {
        const { firstName, lastName, dateOfBirth, email, phone, password } = req.body;

        // Validation basique
        if (!phone || !password) {
            return res.status(400).json({ message: "Le téléphone et le mot de passe sont obligatoires." });
        }

        // Vérifier si le téléphone existe déjà
        const existingPhone = await User.findByPhone(phone);
        if (existingPhone) {
            return res.status(409).json({ message: "Ce numéro de téléphone est déjà utilisé." });
        }

        // Vérifier si l'email existe déjà (s'il est fourni)
        if (email) {
            const existingEmail = await User.findByEmail(email);
            if (existingEmail) {
                return res.status(409).json({ message: "Cet email est déjà utilisé." });
            }
        }

        // Justification : Ne JAMAIS stocker un mot de passe en texte clair.
        // On le hache avec bcrypt (10 tours de complexité)
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Sauvegarde dans la BDD
        const newUser = await User.create({
            first_name: firstName,
            last_name: lastName,
            date_of_birth: dateOfBirth,
            email,
            phone,
            password: hashedPassword
        });

        // On ne renvoie JAMAIS le mot de passe ! (Statut 201 = Créé avec succès)
        res.status(201).json({
            message: "Utilisateur créé avec succès !",
            user: { id: newUser.id, firstName: newUser.first_name, phone: newUser.phone }
        });
    } catch (error) {
        console.error("Erreur serveur lors de l'enregistrement:", error);
        res.status(500).json({ message: "Une erreur est survenue lors de l'inscription." });
    }
};


// ═══════════════════════════════════════════════════════════════
// 2. CONNEXION (Log In)
// ═══════════════════════════════════════════════════════════════
const login = async (req, res) => {
    try {
        const { phone, password } = req.body;

        if (!phone || !password) {
            return res.status(400).json({ message: "Le téléphone et le mot de passe sont obligatoires." });
        }

        // 1. Chercher l'utilisateur par son téléphone
        const user = await User.findByPhone(phone);
        if (!user) {
            return res.status(401).json({ message: "Téléphone ou mot de passe incorrect." });
        }

        // 2. Comparer le mot de passe tapé avec celui crypté dans la BDD
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ message: "Téléphone ou mot de passe incorrect." });
        }

        // 3. Justification JWT : L'utilisateur est authentifié, mais on ne garde pas de "session".
        // C'est du "Stateless". On donne un badge (token) certifié, ici valable 30 jours.
        const payload = { userId: user.id, role: user.role };
        const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: "30d" });

        res.status(200).json({
            message: "Connexion réussie",
            token: token,
            user: {
                id: user.id,
                firstName: user.first_name,
                role: user.role
            }
        });
    } catch (error) {
        console.error("Erreur serveur lors de la connexion:", error);
        res.status(500).json({ message: "Une erreur est survenue lors de la connexion." });
    }
};


// ═══════════════════════════════════════════════════════════════
// 3. MOT DE PASSE OUBLIÉ (Forgot Password)
// ═══════════════════════════════════════════════════════════════
// Justification pour le prof : L'utilisateur entre son email.
// On génère un code OTP à 6 chiffres, on le stocke en BDD avec une expiration de 5 min,
// et on l'envoie par email via le service Resend (ou console.log en mode dev).
const forgotPassword = async (req, res) => {
    try {
        const { email } = req.body;

        if (!email) {
            return res.status(400).json({ message: "L'email est obligatoire." });
        }

        // Chercher l'utilisateur par email
        const user = await User.findByEmail(email);
        if (!user) {
            return res.status(404).json({ message: "Aucun compte n'est associé à cet email." });
        }

        // Générer un code OTP à 6 chiffres
        const otpCode = generateOTP();
        const expiresAt = new Date(Date.now() + 5 * 60 * 1000); // Expire dans 5 minutes

        // Stocker le code en BDD
        await User.storeOTP(user.id, otpCode, expiresAt);

        // Envoyer par email via Resend (ou fallback console)
        // Justification : La doc Resend dit d'utiliser { data, error } et PAS try/catch
        if (resend) {
            const { data, error: emailError } = await resend.emails.send({
                from: "TriQI+ <onboarding@resend.dev>",
                to: [email],
                subject: "Votre code de vérification - TriQI+",
                html: `
                    <div style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; max-width: 420px; margin: 0 auto; padding: 30px; background: #ffffff;">
                        <div style="text-align: center; margin-bottom: 30px;">
                            <h1 style="font-size: 32px; margin: 0;">
                                <span style="color: #e8172c; font-weight: 900;">Tri</span><span style="color: #111; font-weight: 900;">QI+</span>
                            </h1>
                        </div>
                        <p style="color: #555; font-size: 15px; text-align: center; margin-bottom: 25px;">
                            Voici votre code de vérification :
                        </p>
                        <div style="background: #f3f4f6; padding: 25px; border-radius: 16px; text-align: center; margin-bottom: 25px;">
                            <span style="font-size: 36px; font-weight: bold; letter-spacing: 10px; color: #111;">${otpCode}</span>
                        </div>
                        <p style="color: #999; font-size: 13px; text-align: center;">
                            Ce code expire dans <strong>5 minutes</strong>.
                        </p>
                        <hr style="border: none; border-top: 1px solid #eee; margin: 25px 0;" />
                        <p style="color: #ccc; font-size: 11px; text-align: center;">
                            Si vous n'avez pas demandé ce code, ignorez cet email.
                        </p>
                    </div>
                `
            });

            if (emailError) {
                console.error("❌ Erreur d'envoi Resend:", emailError);
                // Fallback : afficher dans la console si l'envoi échoue
                console.log(`\n🔑 ===== CODE OTP POUR ${email} : ${otpCode} ===== 🔑\n`);
            } else {
                console.log(`📧 Email OTP envoyé à ${email} (id: ${data?.id})`);
            }
        } else {
            // Mode développement sans Resend : on affiche le code dans la console du backend
            console.log(`\n🔑 ===== CODE OTP POUR ${email} : ${otpCode} ===== 🔑\n`);
        }

        // On masque l'email dans la réponse pour la sécurité (ex: am***@gmail.com)
        const maskedEmail = email.replace(/(.{2})(.*)(@.*)/, "$1***$3");

        res.status(200).json({
            message: "Code envoyé avec succès !",
            maskedEmail: maskedEmail
        });
    } catch (error) {
        console.error("Erreur forgotPassword:", error);
        res.status(500).json({ message: "Une erreur est survenue." });
    }
};


// ═══════════════════════════════════════════════════════════════
// 4. VÉRIFICATION DU CODE OTP
// ═══════════════════════════════════════════════════════════════
// Justification pour le prof : On vérifie que le code tapé correspond à celui en BDD
// ET qu'il n'est pas expiré. Si c'est bon, on génère un "token de réinitialisation"
// à durée courte (15 min) pour sécuriser l'étape suivante.
const verifyOTP = async (req, res) => {
    try {
        const { email, code } = req.body;

        if (!email || !code) {
            return res.status(400).json({ message: "Email et code sont obligatoires." });
        }

        const user = await User.findByEmail(email);
        if (!user) {
            return res.status(404).json({ message: "Utilisateur introuvable." });
        }

        // Vérifier que le code correspond
        if (user.otp_code !== code) {
            return res.status(401).json({ message: "Code incorrect." });
        }

        // Vérifier que le code n'est pas expiré
        if (new Date() > new Date(user.otp_expires_at)) {
            await User.clearOTP(user.id);
            return res.status(401).json({ message: "Ce code a expiré. Veuillez en demander un nouveau." });
        }

        // Succès ! On efface le code (usage unique) et on génère un token temporaire
        await User.clearOTP(user.id);

        // Token JWT spécial "reset-password" avec une durée de vie courte (15 min)
        const resetToken = jwt.sign(
            { userId: user.id, purpose: "reset-password" },
            process.env.JWT_SECRET,
            { expiresIn: "15m" }
        );

        res.status(200).json({
            message: "Code vérifié avec succès !",
            resetToken: resetToken
        });
    } catch (error) {
        console.error("Erreur verifyOTP:", error);
        res.status(500).json({ message: "Une erreur est survenue." });
    }
};


// ═══════════════════════════════════════════════════════════════
// 5. RÉINITIALISATION DU MOT DE PASSE (Reset Password)
// ═══════════════════════════════════════════════════════════════
// Justification pour le prof : On vérifie d'abord le token temporaire (sécurité),
// puis on hache le nouveau mot de passe et on le met à jour en BDD.
const resetPassword = async (req, res) => {
    try {
        const { token, password } = req.body;

        if (!token || !password) {
            return res.status(400).json({ message: "Token et mot de passe sont obligatoires." });
        }

        if (password.length < 6) {
            return res.status(400).json({ message: "Le mot de passe doit faire au moins 6 caractères." });
        }

        // Vérifier le token de réinitialisation
        let decoded;
        try {
            decoded = jwt.verify(token, process.env.JWT_SECRET);
        } catch (jwtError) {
            return res.status(401).json({ message: "Lien expiré ou invalide. Veuillez recommencer le processus." });
        }

        // Vérifier que le token est bien un token de reset (pas un token de login normal)
        if (decoded.purpose !== "reset-password") {
            return res.status(401).json({ message: "Token invalide." });
        }

        // Hacher le nouveau mot de passe
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Mettre à jour en BDD
        await User.updatePassword(decoded.userId, hashedPassword);

        res.status(200).json({ message: "Mot de passe mis à jour avec succès !" });
    } catch (error) {
        console.error("Erreur resetPassword:", error);
        res.status(500).json({ message: "Une erreur est survenue." });
    }
};


// On exporte toutes les fonctions pour les utiliser dans authRoutes.js
module.exports = {
    register,
    login,
    forgotPassword,
    verifyOTP,
    resetPassword
};
