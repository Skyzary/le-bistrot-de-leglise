'use client';

import React, { useState, useCallback } from 'react';
import dynamic from 'next/dynamic';
import styles from './MenuOverview.module.scss';
import { Button } from '@/components/atoms/Button';
import { Wine, Dices } from 'lucide-react';
import { getWinePairingForDish, WinePairing } from '@/data/winePairings';
import { triggerHaptic } from '@/utils/haptics';
import { menuSectionsPreview as menuSections, rouletteData, themeData } from '@/config/data';

const WinePairingModal = dynamic(
  () => import('@/components/molecules/WinePairingModal').then((mod) => mod.WinePairingModal),
  { ssr: false }
);

const ChefRouletteModal = dynamic(
  () => import('@/components/molecules/ChefRouletteModal').then((mod) => mod.ChefRouletteModal),
  { ssr: false }
);

const MENU_SECTIONS_WITH_PAIRINGS = menuSections.map((section) => ({
  ...section,
  items: section.items.map((item) => ({
    ...item,
    pairing: getWinePairingForDish(item.name),
  })),
}));

export const MenuOverview = () => {
  const [selectedPairing, setSelectedPairing] = useState<WinePairing | null>(null);
  const [isRouletteOpen, setIsRouletteOpen] = useState(false);

  const handleOpenPairing = useCallback((pairing: WinePairing) => {
    triggerHaptic('selection');
    setSelectedPairing(pairing);
  }, []);

  const handleClosePairing = useCallback(() => {
    setSelectedPairing(null);
  }, []);

  const handleOpenRoulette = useCallback(() => {
    triggerHaptic('medium');
    setIsRouletteOpen(true);
  }, []);

  const handleCloseRoulette = useCallback(() => {
    setIsRouletteOpen(false);
  }, []);

  return (
    <section className={styles.section} id="menu-overview">
      <span id="ardoise" style={{ position: 'relative', top: '-80px', display: 'block', visibility: 'hidden' }} />
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>
            {themeData.mode === 'halloween'
              ? "🎃 La Carte & Délices d'Automne"
              : themeData.mode === 'noel'
                ? "🎄 La Carte & Saveurs d'Hiver"
                : 'Aperçu de la Carte'}
          </h2>
          <p className={styles.subtitle}>
            {themeData.mode === 'halloween'
              ? 'Cuisine de saison, viandes sélectionnées, arrivages côtiers & élixirs du Bistrot'
              : themeData.mode === 'noel'
                ? 'Cuisine réconfortante de saison, viandes sélectionnées, arrivages côtiers & cuvées de fêtes'
                : 'Cuisine de saison, viandes sélectionnées et arrivages côtiers'}
          </p>
        </div>
        
        <div className={styles.menuGrid}>
          {MENU_SECTIONS_WITH_PAIRINGS.map((section, idx) => (
            <div key={idx} className={styles.menuColumn}>
              <h3 className={styles.sectionTitle}>{section.title}</h3>
              <div className={styles.itemsList}>
                {section.items.map((item, itemIdx) => (
                  <div key={itemIdx} className={styles.menuItem}>
                    <div className={styles.itemHeader}>
                      <span className={styles.itemName}>{item.name}</span>
                      <span className={styles.itemDots}></span>
                      <span className={styles.itemPrice}>{item.price}</span>
                    </div>
                    {item.desc && <p className={styles.itemDesc}>{item.desc}</p>}
                    {item.pairing && (
                      <button
                        type="button"
                        className={styles.sommelierBtn}
                        onClick={() => handleOpenPairing(item.pairing!)}
                        aria-label={`Accord vin pour ${item.name}`}
                      >
                        <Wine size={12} />
                        <span>Accord sommelier : {item.pairing.wineName} ({item.pairing.appellation})</span>
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        
        <div className={styles.action}>
          {rouletteData.enabled && (
            <button
              type="button"
              className={styles.rouletteTriggerBtn}
              onClick={handleOpenRoulette}
            >
              <Dices size={18} />
              <span>
                {themeData.mode === 'halloween'
                  ? '😈 La Roulette du Diablotin'
                  : themeData.mode === 'noel'
                    ? '🎁 La Roulette de Noël du Chef'
                    : 'Indécis ? La Roulette du Chef'}
              </span>
            </button>
          )}
          <Button variant="secondary" href="/menu">Voir la carte complète</Button>
        </div>
      </div>

      {selectedPairing && (
        <WinePairingModal
          pairing={selectedPairing}
          onClose={handleClosePairing}
        />
      )}

      {rouletteData.enabled && isRouletteOpen && (
        <ChefRouletteModal
          isOpen={isRouletteOpen}
          onClose={handleCloseRoulette}
        />
      )}
    </section>
  );
};
