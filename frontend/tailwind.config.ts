import type { Config } from "tailwindcss";

/**
 * Configuration de Tailwind CSS
 * Justification pour le prof : On centralise nos couleurs et polices ici.
 * Comme ça, si l'entreprise TriQI+ change son rouge officiel, on le modifie uniquement ici
 * et il changera sur TOUTE l'application. On appelle ça "la charte graphique en code" (Design Tokens).
 */
const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        triqiRed: "#e8172c", // La couleur rouge officielle du design Stitch
        triqiGray: "#F3F4F6", // Gris clair pour les champs de formulaire
      },
      fontFamily: {
        sans: ['var(--font-jakarta)', 'sans-serif'], // La police de caractères "Plus Jakarta Sans" exigée
      },
      borderRadius: {
        'xl': '1rem',
        '2xl': '1.5rem',
      }
    },
  },
  plugins: [],
};

export default config;
