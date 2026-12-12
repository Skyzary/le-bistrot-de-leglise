import dynamic from 'next/dynamic';
import styles from './page.module.scss';
import { Header } from '@/components/organisms/Header';
import { Hero } from '@/components/organisms/Hero';
import { ReviewShowcase } from '@/components/organisms/ReviewShowcase';
import { ScrollReveal } from '@/components/atoms/ScrollReveal';

const Philosophy = dynamic(() =>
  import('@/components/organisms/Philosophy').then((mod) => mod.Philosophy)
);
const EventsSection = dynamic(() =>
  import('@/components/organisms/EventsSection').then((mod) => mod.EventsSection)
);
const MenuOverview = dynamic(() =>
  import('@/components/organisms/MenuOverview').then((mod) => mod.MenuOverview)
);
const GallerySection = dynamic(() =>
  import('@/components/organisms/GallerySection').then((mod) => mod.GallerySection)
);
const TourismDiscovery = dynamic(() =>
  import('@/components/organisms/TourismDiscovery').then((mod) => mod.TourismDiscovery)
);
const ReservationBlock = dynamic(() =>
  import('@/components/organisms/ReservationBlock').then((mod) => mod.ReservationBlock)
);
const QuickActionMenu = dynamic(() =>
  import('@/components/organisms/QuickActionMenu').then((mod) => mod.QuickActionMenu)
);
const Footer = dynamic(() =>
  import('@/components/organisms/Footer').then((mod) => mod.Footer)
);

export default function Home() {
  return (
    <main className={styles.main}>
      <Header />
      <Hero />
      <ReviewShowcase />
      <ScrollReveal><Philosophy /></ScrollReveal>
      <ScrollReveal><EventsSection /></ScrollReveal>
      <ScrollReveal><MenuOverview /></ScrollReveal>
      <ScrollReveal><GallerySection /></ScrollReveal>
      <ScrollReveal><TourismDiscovery /></ScrollReveal>
      <ScrollReveal><ReservationBlock /></ScrollReveal>
      <Footer />
      <QuickActionMenu />
    </main>
  );
}
