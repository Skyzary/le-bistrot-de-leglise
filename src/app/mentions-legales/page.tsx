import React from 'react';
import type { Metadata } from 'next';
import { Header } from '@/components/organisms/Header';
import { Footer } from '@/components/organisms/Footer';
import styles from '@/styles/legal.module.scss';

export const metadata: Metadata = {
  title: "Mentions Légales | Le Bistrot de l'Église",
  description: "Mentions légales du site Le Bistrot de l'Église (SASU ST JACQUES) à Fabrègues.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function MentionsLegales() {
  return (
    <main className={styles.main}>
      <Header />
      <div className={styles.content}>
        <h1 className={styles.title}>Mentions Légales</h1>

        <h2 className={styles.heading}>Éditeur du site</h2>
        <p>
          Le présent site <strong>lebistrotdeleglise.fr</strong> est édité par la société <strong>ST JACQUES</strong>, exploitant l&apos;enseigne <strong>Le Bistrot de l&apos;Église</strong>.
        </p>
        <p className={styles.paragraphSpaced}>
          <strong>Forme juridique :</strong> SASU (Société par Actions Simplifiée Unipersonnelle)<br />
          <strong>Capital social :</strong> 1 000,00 €<br />
          <strong>Siège social :</strong> 4 place du 11 novembre 1918, 34690 Fabrègues, France<br />
          <strong>SIREN :</strong> 922 315 874<br />
          <strong>SIRET (siège) :</strong> 922 315 874 00011<br />
          <strong>RCS :</strong> 922 315 874 R.C.S. Montpellier (inscrit au greffe de Montpellier le 19/12/2022)<br />
          <strong>Numéro de TVA intracommunautaire :</strong> FR33922315874<br />
          <strong>Numéro EUID :</strong> FR3405.922315874<br />
          <strong>Téléphone :</strong> <a href="tel:0434117585" className={styles.link}>04 34 11 75 85</a><br />
          <strong>Email :</strong> <a href="mailto:contact@lebistrotdeleglise.fr" className={styles.link}>contact@lebistrotdeleglise.fr</a><br />
          <strong>Directeur de la publication :</strong> Le représentant légal de la société ST JACQUES
        </p>

        <h2 className={styles.heading}>Hébergement</h2>
        <p>
          Le site est hébergé par :<br />
          <strong>Netlify, Inc.</strong><br />
          512 2nd Street, Suite 200, San Francisco, CA 94107, États-Unis<br />
          Site web :{' '}
          <a href="https://www.netlify.com" target="_blank" rel="noopener noreferrer" className={styles.link}>
            https://www.netlify.com
          </a><br />
          Contact :{' '}
          <a href="mailto:support@netlify.com" className={styles.link}>
            support@netlify.com
          </a>
        </p>

        <h2 className={styles.heading}>Propriété intellectuelle</h2>
        <p>
          L&apos;ensemble de ce site (textes, photographies, logos, graphismes, icônes, structure) relève de la législation française et internationale sur le droit d&apos;auteur et la propriété intellectuelle. Tous les droits de reproduction sont réservés, y compris pour les documents téléchargeables et les représentations iconographiques et photographiques.
        </p>

        <h2 className={styles.heading}>Données personnelles &amp; Cookies</h2>
        <p>
          Pour en savoir plus sur la collecte et le traitement de vos données personnelles ainsi que sur l&apos;utilisation des cookies, veuillez consulter notre{' '}
          <a href="/politique-de-confidentialite" className={styles.link}>
            Politique de Confidentialité
          </a>{' '}
          et notre page{' '}
          <a href="/cookies" className={styles.link}>
            Gestion des Cookies
          </a>.
        </p>

        <h2 className={styles.heading}>Médiation de la consommation</h2>
        <p>
          Conformément aux articles L.616-1 et R.616-1 du Code de la consommation, tout consommateur a le droit de recourir gratuitement à un médiateur de la consommation en vue de la résolution amiable d&apos;un litige qui l&apos;opposerait à un professionnel.
        </p>
      </div>
      <div className={styles.footerWrapper}>
        <Footer />
      </div>
    </main>
  );
}
