# TriQI+ — Project Context File
> Auto-generated: 2026-03-15 | Updated throughout the project

---

## 📋 Project Overview  
- **App Name**: TriQI+
- **Type**: Mobile App (Delivery/Logistics)
- **Tagline**: "Des itinéraires plus intelligents. Assurez vos livraisons."
- **Target**: Mobile-first (test via Chrome F12 mobile emulation)

---

## 🏗️ Tech Stack
| Layer | Technology | Status |
|-------|-----------|--------|
| **Frontend** | Next.js (React) + Tailwind CSS | ✅ En place |
| **Backend** | Express.js (Node) — REST API | ✅ En place |
| **Database** | PostgreSQL local (WSL Ubuntu) → Supabase (future) | ✅ En place |
| **Auth** | JWT Tokens (phone + password) | ✅ En place |
| **Styling** | Tailwind CSS (mobile-first) | ✅ En place |
| **Email OTP** | Resend (gratuit, 100 emails/jour) | ✅ En place |
| **Testing** | Chrome F12 Mobile Emulation | — |

---

## 🎨 Design System (from Stitch)
- **Stitch Project ID**: `14098227337135738686`
- **Stitch Project Title**: TriQI+ Create Delivery Offer
- **Device Type**: Mobile
- **Color Mode**: Light
- **Font**: Plus Jakarta Sans
- **Roundness**: Full rounded
- **Primary Color**: `#e8172c` (Red)
- **Saturation**: 3

---

## 📱 Screens — Reference Designs

### Screen 1: Landing / Splash Page
- **Source**: Stitch screen `3062187033130466323`
- **Elements**:
  - TriQI+ logo (Tri = red, QI+ = black, bold)
  - Tagline: "Des itinéraires plus intelligents. Assurez vos livraisons."
  - "Log In" button (red, rounded)
  - "Sign Up" button (grey, rounded)
  - "Forgot Password?" text link
- **Screenshot**: `design_image_1_1773583556550.png` (in artifacts)

### Screen 2: Login Page  
- **Source**: Stitch screen `3062187033130464844`
- **Elements**:
  - Red header area with "Welcome Back" (white text, bold)
  - White card overlay
  - "Input Your Phone Number" field (placeholder: +213*********)
  - "Password" field (with eye toggle icon)
  - "Log In" button (red, rounded pill)
  - "Forgot Password?" link (bold, black)
  - "Don't have an account? Sign Up" (Sign Up in red/link)
- **Screenshot**: `triqi_login_screen_1_1773583530037.png` (in artifacts)

### Screen 3: Create Account (Sign Up)
- **Source**: Stitch screen `041bde3c491040b9800a8837b09fad9f`
- **Elements**: 7 fields (First Name, Last Name, DOB, Email, Phone +213, Password, Confirm Password)
- **Screenshot**: `triqi_signup_screen_verification_1773609263704.png` (in artifacts)

### Screen 4: Forgot Password
- **Source**: Stitch screen `28ab2c730bf24b49aeca00abb067cc41`
- **Elements**: Lock icon, text instructions, Phone +213 input, Send Code button
- **Screenshot**: `design_image_forgot_password_1773609301047.png` (in artifacts)

### Screen 5: OTP Verification
- **Source**: Stitch screen `8f9b5e96e37a4f5d862173af397be501`
- **Elements**: OTP boxes (6 digits), Masked phone number, Verify button, Resend timer
- **Screenshot**: `verification_code_screen_1773609329011.png` (in artifacts)

### Screen 6: New (Reset) Password
- **Source**: Stitch screen `aa7d0a67429d4b758addef07921ba92b`
- **Elements**: Key icon, New & Confirm password inputs, Password strength bar
- **Screenshot**: `triqi_design_screen_1773609358954.png` (in artifacts)

---

## 🗂️ All Stitch Screens in Project
| Screen ID | Title | Size | Visible |
|-----------|-------|------|---------|
| `c5e2daad6da84c9db8b03725cf2740ac` | TriQI+ Create Delivery Offer | 780×2206 | ✅ |
| `fc452d43b12c42ceac973e5bb5b6ab22` | TriQI+ Create Delivery Offer | 780×1884 | ✅ |
| `428a81822f144d11b8f8339fb71b77b5` | TriQI+ Create Delivery Offer | 780×1768 | ✅ |
| `bc0bc6e9b3a14530b4189ea87ddf448f` | TriQI+ Driver Profile | 780×1912 | ✅ |
| `1db739c3a9a949519e63e1e694a7917c` | TriQI+ Driver Profile | 780×2596 | ✅ |
| `0a2c6af274f948d8a8bbb1d39c1d58cb` | (hidden) | 390×884 | ❌ |
| `9bb6680caef24bfba44e1a699d6ea533` | (hidden) | 390×884 | ❌ |
| `ab2b75aba8f54dfbae8fb8f2cf3b00ba` | (hidden, desktop) | 1280×1024 | ❌ |
| `b52fd9475e494834b01273ecb1fa3802` | (hidden) | 390×884 | ❌ |
| `3062187033130464844` | image.png (Login ref) | 328×708 | ✅ |
| `3062187033130466323` | image.png (Landing ref) | 327×703 | ✅ |
| `041bde3c491040b9800a8837b09fad9f` | TriQI+ Create Account | 780×2212 | ✅ |
| `28ab2c730bf24b49aeca00abb067cc41` | TriQI+ Forgot Password | 780×1768 | ✅ |
| `8f9b5e96e37a4f5d862173af397be501` | TriQI+ OTP Verification | 780×1768 | ✅ |
| `aa7d0a67429d4b758addef07921ba92b` | TriQI+ Reset Password | 780×1768 | ✅ |

---

## 🚀 Development Roadmap
| Phase | Feature | Status |
|-------|---------|--------|
| 1 | Project Setup (Next.js + Tailwind + Express) | ✅ |
| 2 | Landing/Splash Screen (front) | ✅ |
| 3 | Login Screen (front + back connectés) | ✅ |
| 4 | Sign Up / Create Account Screen (front + back connectés) | ✅ |
| 5 | Forgot Password Screen (front + back + Resend email) | ✅ |
| 6 | OTP Verification Screen (front + back, 6 chiffres, timer) | ✅ |
| 7 | Reset Password Screen (front + back, barre de force) | ✅ |
| 8 | Backend Auth API complet (5 routes, JWT, bcrypt, OTP) | ✅ |
| 9 | Dashboard placeholder + Logout | ✅ |
| 10 | Auth Middleware (JWT protection routes) | ✅ |
| 11 | Create Delivery Offer Screens | 🔲 |
| 12 | Driver Profile Screens | 🔲 |
| 13 | Migration vers Supabase | 🔲 |

---

## ✅ Decisions Made

1. **Database**: PostgreSQL local (WSL Ubuntu) → migration vers Supabase quand la base sera créée (projet entre amis)
2. **Auth method**: JWT Tokens
3. **Phone number format**: Algérie uniquement (+213)
4. **Styling**: Tailwind CSS (mobile-first)
5. **State management**: TBD (Context API par défaut)
6. **API structure**: REST API classique avec Express
7. **Deployment**: Local uniquement pour tests (pas de déploiement)
8. **Testing**: Chrome F12 Mobile Emulation
9. **Sign Up fields**: Nom, Prénom, Date de naissance, Email, Numéro de téléphone, Mot de passe
10. **Roles**: Livreurs (drivers) + Clients (sociétés) — même interface login/signup
11. **OTP via Email** : Resend (gratuit) au lieu de SMS (Twilio = payant). Justification : coût nul pour un prototype
12. **OTP 6 chiffres** avec expiration 5 minutes
13. **Reset Token** : JWT séparé à durée courte (15 min) pour sécuriser le reset password
11. **App type**: App de livraison pour grandes sociétés

## ❓ Questions restantes
- Quel rôle choisir au Sign Up ? (sélecteur Driver/Client ?)

---

## 📝 Session Log
| Date | What was done |
|------|---------------|
| 2026-03-15 | Project context created. Stitch connection verified. 2 reference images retrieved (Landing + Login). |
| 2026-03-16 | Generated 4 new auth UI screens in Stitch (Sign Up, Forgot Pwd, OTP, Reset Pwd). User validated designs. Transitioning to project setup. |
| 2026-04-02 | **Phase Login COMPLÈTE.** Backend: 5 routes auth (register, login, forgot-password, verify-otp, reset-password), Resend email OTP, auth middleware JWT. Frontend: 7 pages (Landing, Login, Sign Up, Forgot Password, OTP 6 digits + timer, Reset Password + strength bar, Dashboard + logout). API service centralisé. Toutes les pages connectées front↔back. |

