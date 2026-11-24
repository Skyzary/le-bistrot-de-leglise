'use client';

import React, { useState } from 'react';
import styles from './MapEmbed.module.scss';
import { MapPin } from 'lucide-react';

interface MapEmbedProps {
  src: string;
  title: string;
}

export const MapEmbed: React.FC<MapEmbedProps> = ({ src, title }) => {
  const [shouldLoad, setShouldLoad] = useState(false);

  return (
    <div className={styles.mapContainer}>
      {shouldLoad ? (
        <iframe
          title={title}
          src={src}
          width="100%"
          height="100%"
          allowFullScreen={false}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      ) : (
        <button
          type="button"
          className={styles.placeholder}
          onClick={() => setShouldLoad(true)}
        >
          <MapPin size={28} className={styles.pinIcon} />
          <span className={styles.placeholderTitle}>Afficher la carte Google Maps</span>
          <span className={styles.placeholderNotice}>
            En affichant la carte, vous acceptez le chargement de contenus tiers (Google Maps) susceptibles de déposer des cookies.
          </span>
        </button>
      )}
    </div>
  );
};
