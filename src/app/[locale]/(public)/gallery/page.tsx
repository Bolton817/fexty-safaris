import React from 'react';
import type { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { Camera } from 'lucide-react';
import PageHero from '@/components/ui/PageHero';
import GalleryGridClient from '@/components/gallery/GalleryGridClient';

export const revalidate = 3600; // ISR cache every hour

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://fextysafaris.com';
  const heroImage = '/images/gallery%20images/diani-ocean-golden-hour.jpeg';

  return {
    title: 'Guest Experiences & Safari Visuals | Gallery',
    description: 'Explore authentic traveler photos and visual memories — sun-drenched coastal escapes, luxury resort stays, wildlife encounters, and untamed African adventures.',
    keywords: [
      'Fexty Safaris Gallery',
      'Kenya Client Photos',
      'Diani Beach Photos',
      'Jacaranda Resort Photos',
      'African Safari Photos',
      'Maasai Mara Gallery',
      'Guest Travel Memories'
    ],
    metadataBase: new URL(siteUrl),
    alternates: {
      canonical: `/${locale}/gallery`,
      languages: {
        en: '/en/gallery',
        sw: '/sw/gallery',
        fr: '/fr/gallery',
        es: '/es/gallery',
        de: '/de/gallery',
        zh: '/zh/gallery',
        ar: '/ar/gallery',
      },
    },
    openGraph: {
      title: 'Guest Experiences & Safari Visuals | Fexty Safaris Gallery',
      description: 'Real moments captured by our travelers — from sun-drenched coastal escapes and luxury resort dining to untamed savanna wildlife.',
      url: `/${locale}/gallery`,
      siteName: 'Fexty Safaris',
      locale: locale,
      type: 'website',
      images: [
        {
          url: heroImage,
          width: 1200,
          height: 630,
          alt: 'Fexty Safaris Client Photos & Safari Gallery',
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Guest Experiences & Safari Visuals | Fexty Safaris Gallery',
      description: 'Real moments captured by our travelers — from sun-drenched coastal escapes and luxury resort dining to untamed savanna wildlife.',
      images: [heroImage],
      creator: '@FextySafaris',
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
  };
}

export default async function GalleryPage() {
  const t = await getTranslations('Gallery');

  const clientImages = [
    '/images/gallery%20images/savanna-lodge-pool-elephant-visit.jpeg',
    '/images/gallery%20images/jacaranda-resort-ocean-pool.jpg',
    '/images/gallery%20images/fexty-safaris-bush-picnic-cruiser.jpeg',
    '/images/gallery%20images/client-ocean-view-cliff.jpeg',
    '/images/gallery%20images/malindi-dunes-orange-quad-bike.jpeg',
    '/images/gallery%20images/diani-ocean-golden-hour.jpeg',
    '/images/gallery%20images/glass-bottom-boat-snorkeling-excursion.jpeg',
    '/images/gallery%20images/client-poolside-lounge-smile.jpeg',
    '/images/gallery%20images/marafa-hells-kitchen-canyon-hike.jpeg',
    '/images/gallery%20images/jacaranda-beach-villas-palms.jpg',
    '/images/gallery%20images/safari-game-drive-cruiser-trio.jpeg',
    '/images/gallery%20images/family-diani-beach-waves.jpeg',
    '/images/gallery%20images/sunset-palm-pool-stone-bridge.jpeg',
    '/images/gallery%20images/mambrui-sand-dunes-quad-bikes.jpeg',
    '/images/gallery%20images/family-poolside-fun.jpeg',
    '/images/gallery%20images/aerial-safari-lodge-thatched-pool.jpeg',
    '/images/gallery%20images/coastal-sunset-reflections.jpeg',
    '/images/gallery%20images/fexty-safaris-waterpark-tube-fun.jpeg',
    '/images/gallery%20images/ocean-view-terrace-dining.jpeg',
    '/images/gallery%20images/safari-land-cruiser-pop-up-roof.jpeg',
    '/images/gallery%20images/client-beanbag-relaxing.jpeg',
    '/images/gallery%20images/beach-cruiser-hood-adventure-pose.jpeg',
    '/images/gallery%20images/client-fresh-coconut-drink.jpeg',
    '/images/gallery%20images/luxury-safari-cottage-veranda.jpeg',
    '/images/gallery%20images/client-ocean-tides-smile.jpeg',
    '/images/gallery%20images/ocean-snorkeling-marine-park-swim.jpeg',
    '/images/gallery%20images/resort-lazy-river-pool.jpeg',
    '/images/gallery%20images/marafa-canyon-selfie-vista.jpeg',
    '/images/gallery%20images/client-coastal-selfie.jpeg',
    '/images/gallery%20images/safari-lodge-dining-group-laugh.jpeg',
    '/images/gallery%20images/beach-stroll-sunset.jpeg',
    '/images/gallery%20images/sand-dunes-orange-atv-portrait.jpeg',
    '/images/gallery%20images/beachfront-restaurant-relaxation.jpeg',
    '/images/gallery%20images/coastal-resort-grand-staircase-villa.jpeg',
    '/images/gallery%20images/resort-gourmet-appetizers.jpeg',
    '/images/gallery%20images/safari-camp-campfire-seating.jpeg',
    '/images/gallery%20images/resort-breakfast-dining.jpeg',
    '/images/gallery%20images/fexty-safaris-team-nairobi.jpeg',
    '/images/gallery%20images/luxury-breakfast-spread.jpeg',
    '/images/gallery%20images/safari-land-cruiser-front-savanna.jpeg',
    '/images/gallery%20images/client-resort-welcome-smile.jpeg',
    '/images/gallery%20images/coastal-sand-dunes-action-pose.jpeg',
    '/images/gallery%20images/resort-architecture-hallway.jpeg',
    '/images/gallery%20images/luxury-safari-lodge-suite-bedroom.jpeg',
    '/images/gallery%20images/guest-hallway-portrait.jpeg',
    '/images/gallery%20images/marine-park-snorkeling-adventure.jpeg',
    '/images/gallery%20images/jacaranda-beach-resort-entrance.jpg',
    '/images/gallery%20images/fexty-safaris-branded-cruiser-rear.jpeg',
    '/images/gallery%20images/coastal-villa-elephant-statue-lawn.jpeg',
    '/images/gallery%20images/beach-quad-bike-arms-wide.jpeg',
    '/images/gallery%20images/safari-land-cruiser-plaid-interior.jpeg',
    '/images/gallery%20images/fexty-safaris-red-hoodie-tour-car.jpeg',
    '/images/gallery%20images/golden-dunes-quad-rider-shades.jpeg',
    '/images/gallery%20images/tropical-resort-poolside-bridge-guest.jpeg',
    '/images/gallery%20images/safari-game-drive-couple-cruiser.jpeg',
    '/images/gallery%20images/coastal-reef-snorkeling-gear.jpeg',
    '/images/gallery%20images/hells-kitchen-canyon-group-trek.jpeg',
    '/images/gallery%20images/beach-orange-quad-bike-standing.jpeg',
    '/images/gallery%20images/kenya-tourism-advocacy-nairobi.jpeg',
    '/images/gallery%20images/coastal-sand-dunes-atv-stand.jpeg',
  ];

  return (
    <div className="flex-1 flex flex-col bg-sand-50">
      {/* 1. Page Hero */}
      <PageHero
        topLabel={t('topLabel')}
        title={t('heroTitle')}
        subtitle={t('heroSubtitle')}
        image="/images/gallery%20images/diani-ocean-golden-hour.jpeg"
        icon={<Camera className="w-10 h-10 text-sunset-400" />}
      />

      {/* 2. Pinterest-Style Masonry Grid */}
      <section className="py-12 md:py-16">
        <GalleryGridClient images={clientImages} />
      </section>
    </div>
  );
}
