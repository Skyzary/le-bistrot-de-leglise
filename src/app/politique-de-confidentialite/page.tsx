import React from 'react';
import type { Metadata } from 'next';
import { Header } from '@/components/organisms/Header';
import { Footer } from '@/components/organisms/Footer';
import styles from '@/styles/legal.module.scss';

export const metadata: Metadata = {
  title: "Politique de Confidentialité | Le Bistrot de l'Église",
  description: "Politique de confidentialité et protection des données personnelles (RGPD) du site Le Bistrot de l'Église.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function PolitiqueConfidentialite() {
  return (
    <main className={styles.main}>
      <Header />
      <div className={styles.content}>
        <h1 className={styles.title}>Politique de Confidentialité</h1>

        <h2 className={styles.heading}>Responsable de traitement</h2>
        <p>
          Le responsable du traitement des données personnelles collectées sur le site <strong>https://lebistrotdeleglise.fr</strong> est la société <strong>ST JACQUES</strong> (SASU, SIREN 922 315 874), exploitant l&apos;enseigne <strong>Le Bistrot de l&apos;Église</strong>, située au 4 place du 11 novembre 1918, 34690 Fabrègues.<br />
          Email : <a href="mailto:contact@lebistrotdeleglise.fr" className={styles.link}>contact@lebistrotdeleglise.fr</a><br />
          Téléphone : <a href="tel:0434117585" className={styles.link}>04 34 11 75 85</a>
        </p>

        <h2 className={styles.heading}>Données collectées et finalités</h2>
        <p>
          Nous collectons uniquement les données personnelles strictement nécessaires au traitement de vos demandes de réservation de table (nom, numéro de téléphone, adresse e-mail, date, heure, nombre de couverts et éventuelles demandes particulières telles que des allergies alimentaires). Ces données sont traitées sur la base de l&apos;exécution de mesures précontractuelles liées à votre réservation. Elles ne sont jamais vendues ni cédées à des tiers à des fins commerciales.
        </p>

        <h2 className={styles.heading}>Sous-traitants et transferts hors Union Européenne</h2>
        <p>
          Pour assurer le fonctionnement du site et l&apos;envoi des notifications de réservation, nous faisons appel aux prestataires techniques suivants :
        </p>
        <ul className={styles.list}>
          <li><strong>Netlify, Inc.</strong> (États-Unis) : hébergement du site web.</li>
          <li><strong>Resend, Inc.</strong> (États-Unis) : acheminement des e-mails de demande de réservation.</li>
        </ul>
        <p className={styles.paragraphSmallSpaced}>
          Ces transferts sont encadrés par des garanties appropriées conformément au RGPD (Clauses Contractuelles Types de la Commission européenne).
        </p>

        <h2 className={styles.heading}>Durée de conservation</h2>
        <p>
          Vos données personnelles sont conservées uniquement pour la durée nécessaire à la gestion de votre réservation et de la relation client, et au maximum pendant 36 mois à compter de votre dernier contact.
        </p>

        <h2 className={styles.heading}>Vos droits (RGPD &amp; Bloctel)</h2>
        <p>
          Conformément au Règlement Général sur la Protection des Données (RGPD) et à la loi Informatique et Libertés, vous disposez d&apos;un droit d&apos;accès, de rectification, d&apos;effacement, de limitation et d&apos;opposition au traitement de vos données personnelles. Pour exercer ces droits, contactez-nous à{' '}
          <a href="mailto:contact@lebistrotdeleglise.fr" className={styles.link}>
            contact@lebistrotdeleglise.fr
          </a>.
        </p>
        <p className={styles.paragraphSpaced}>
          Si vous estimez que vos droits ne sont pas respectés, vous pouvez introduire une réclamation auprès de la <strong>CNIL</strong> (Commission Nationale de l&apos;Informatique et des Libertés) sur{' '}
          <a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer" className={styles.link}>
            www.cnil.fr
          </a>.
        </p>
        <p className={styles.paragraphSpaced}>
          Conformément à l&apos;article L.223-2 du Code de la consommation, vous avez également le droit de vous inscrire gratuitement sur la liste d&apos;opposition au démarchage téléphonique <strong>Bloctel</strong> sur{' '}
          <a href="https://www.bloctel.gouv.fr" target="_blank" rel="noopener noreferrer" className={styles.link}>
            www.bloctel.gouv.fr
          </a>.
        </p>
      </div>
      <div className={styles.footerWrapper}>
        <Footer />
      </div>
    </main>
  );
}
