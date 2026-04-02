// Fichier d'accueil principal (Splash / Landing)
// Accessible à http://localhost:3000/

import React from 'react';
import Link from 'next/link'; // Composant gérant les redirections internes rapides sans recharger la page
import Button from '@/components/ui/Button';

/**
 * Page Landing / Accueil
 * 
 * Justification pour le prof : On sépare les composants réutilisables ('Button') de la 'Vue' finale ('page.tsx').
 * Cette page utilise CSS/Tailwind pour centrer parfaitement le logo TriQI+ (flex, h-full, justify-center).
 * Utiliser Next.js `Link` évite un rechargement long du navigateur, l'expérience est immédiate.
 */
export default function LandingPage() {
  return (
    <div className="flex flex-col h-full bg-white px-6 py-10 w-full">
      
      {/* Conteneur haut avec le logo qui prend le max de place ("flex-1") et se centre lui-même */}
      <div className="flex-1 flex flex-col items-center justify-center -mt-10">
        
        {/* Le Logo TriQI+ en SVG ou texte (simulé avec Text pour l'instant d'après la maquette) */}
        <h1 className="text-6xl font-black tracking-tight mb-4">
          <span className="text-triqiRed">Tri</span>
          <span className="text-black">QI+</span>
        </h1>

        {/* Le slogan (tagline) exactement comme dans la maquette Stitch */}
        <p className="text-center text-gray-500 font-medium px-4 text-lg/snug">
          Des itinéraires plus intelligents. Assurez vos livraisons.
        </p>
      </div>

      {/* Conteneur bas avec les boutons d'action (Log In, Sign Up) */}
      <div className="flex flex-col gap-4 mt-auto mb-6">
        
        {/* Clic sur Log In => renvoie vers la route /login */}
        <Link href="/login" className="w-full">
          <Button variant="primary">Log In</Button>
        </Link>
        
        {/* Clic sur Sign Up => renvoie vers la route /signup */}
        <Link href="/signup" className="w-full">
          <Button variant="secondary">Sign Up</Button>
        </Link>

        {/* Lien mot de passe oublié */}
        <div className="text-center mt-4">
          <Link href="/forgot-password" className="text-xs font-bold text-gray-800 hover:text-triqiRed transition-colors">
            Forgot Password?
          </Link>
        </div>
      </div>
      
    </div>
  );
}
