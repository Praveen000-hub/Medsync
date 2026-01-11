'use client';
import { LocationBar } from '@/components/Layout/LocationBar';
import { HeroSearch } from '@/components/Home/HeroSearch';
import { FeatureGrid } from '@/components/Home/FeatureGrid';
import { PromoBanner } from '@/components/Home/PromoBanner';
import { CategoryCards } from '@/components/Home/CategoryCards';
import { useUser } from '@/lib/hooks/useAuth';

export default function Home() {
  const { user } = useUser();

  return (
    <>
      {/* Location Bar – YOUR FEATURE */}
      <LocationBar />

      {/* Hero Section with Search */}
      <HeroSearch />

      {/* Feature Grid – Upload Rx / AI Consult / Chatbot / Doctor */}
      <FeatureGrid />

      {/* Promo Banner */}
      <PromoBanner />

      {/* Category Cards (1mg style) */}
      <CategoryCards />
    </>
  );
}
