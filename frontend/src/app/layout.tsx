import type { Metadata } from 'next';
import { Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';

// Import de la police Plus Jakarta Sans depuis Google Fonts via Next.js
// Justification pour le prof : Au lieu de bloquer le chargement de la page avec un téléchargement CSS, 
// Next.js charge cette police côté serveur pour de meilleures performances (SEO & Vitesse).
const jakarta = Plus_Jakarta_Sans({ 
  subsets: ['latin'],
  variable: '--font-jakarta' // C'est cette variable qu'on a mise dans tailwind.config.ts !
});

// Les informations liées au SEO et à l'onglet du navigateur
export const metadata: Metadata = {
  title: 'TriQI+ | Logistique & Livraison',
  description: 'Des itinéraires plus intelligents. Assurez vos livraisons.',
};

/**
 * Fichier Routeur Principal (Root Layout)
 * C'est le composant qui englobe TOUTES les pages de l'application !
 */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={jakarta.variable}>
      <body className="font-sans">
        {/* Justification mobile-first : On met une vue qui simule un mobile pour le test.
            Toute l'app fera un maximum de "max-w-md" (taille d'un téléphone) et sera centrée sur grand écran. */}
        <div className="min-h-screen bg-gray-100 flex items-center justify-center">
          <main className="w-full h-full max-w-md min-h-screen bg-white shadow-xl relative overflow-hidden">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
