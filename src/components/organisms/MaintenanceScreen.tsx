import styles from './MaintenanceScreen.module.scss';

export function MaintenanceScreen() {
  return (
    <main className={styles.wrapper} role="main" aria-labelledby="maintenance-title">
      <div className={styles.glow} aria-hidden="true" />
      <section className={styles.card}>
        <div className={styles.badge}>
          <span className={styles.dot} aria-hidden="true" />
          <span>Maintenance en cours</span>
        </div>

        <p className={styles.brand}>Le Bistrot de l&apos;Église</p>

        <h1 id="maintenance-title" className={styles.title}>
          Le site est en maintenance
        </h1>

        <div className={styles.divider} aria-hidden="true" />

        <p className={styles.description}>
          Nous effectuons actuellement une mise à jour afin de mieux vous accueillir.
          Merci de votre patience, nous serons de retour très bientôt.
        </p>

        <p className={styles.location}>Fabrègues · Cuisine authentique &amp; bistronomie</p>
      </section>
    </main>
  );
}
