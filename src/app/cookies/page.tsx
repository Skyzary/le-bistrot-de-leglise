import React from 'react';
import type { Metadata } from 'next';
import { Header } from '@/components/organisms/Header';
import { Footer } from '@/components/organisms/Footer';
import styles from '@/styles/legal.module.scss';

export const metadata: Metadata = {
  title: "Gestion des Cookies | Le Bistrot de l'Église",
  description: "Politique d'utilisation des cookies et traceurs sur le site Le Bistrot de l'Église.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function CookiesPage() {
  return (
    <main className={styles.main}>
      <Header />
      <div className={styles.content}>
        <h1 className={styles.title}>Gestion des Cookies</h1>

        <h2 className={styles.heading}>Cookies utilisés sur ce site</h2>
        <p>
          Le site <strong>lebistrotdeleglise.fr</strong> n&apos;utilise aucun cookie publicitaire, ni aucun outil de suivi ou d&apos;analyse d&apos;audience (analytics) nécessitant un consentement préalable.
        </p>
        <p className={styles.paragraphSpaced}>
          Nous utilisons uniquement le stockage technique local du navigateur (<code>sessionStorage</code>) afin de pré-remplir temporairement votre formulaire de réservation lorsque vous sélectionnez un plat ou un accord mets et vins. Ces données ne quittent pas votre appareil et sont automatiquement effacées à la fermeture de l&apos;onglet.
        </p>

        <h2 className={styles.heading}>Contenus tiers (Google Maps)</h2>
        <p>
          La carte interactive Google Maps permettant de localiser le restaurant n&apos;est pas chargée automatiquement. Elle s&apos;affiche uniquement si vous cliquez volontairement sur le bouton « Afficher la carte Google Maps ». Ce chargement peut entraîner le dépôt de cookies par Google conformément à sa propre politique de confidentialité.
        </p>

        <h2 className={styles.heading}>Paramétrage de votre navigateur</h2>
        <p>
          Vous pouvez à tout moment configurer votre navigateur (Chrome, Firefox, Safari, Edge, etc.) pour bloquer ou supprimer les cookies enregistrés sur votre appareil.
        </p>
      </div>
      <div className={styles.footerWrapper}>
        <Footer />
      </div>
    </main>
  );
}
