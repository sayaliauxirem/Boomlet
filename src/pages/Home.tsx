import React, { lazy, Suspense } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

const HeroSection = lazy(() => import('@/components/home/HeroSection'));
const CategoryGrid = lazy(() => import('@/components/home/CategoryGrid'));
const TrustBar = lazy(() => import('@/components/home/TrustBar'));
const FeaturedListings = lazy(() => import('@/components/home/FeaturedListings'));
const HowItWorks = lazy(() => import('@/components/home/HowItWorks'));
const PlatformStats = lazy(() => import('@/components/home/PlatformStats'));
const MapDiscovery = lazy(() => import('@/components/home/MapDiscovery'));
const Testimonials = lazy(() => import('@/components/home/Testimonials'));
const BlogSection = lazy(() => import('@/components/home/BlogSection'));
const KYCBanner = lazy(() => import('@/components/home/KYCBanner'));
const AppDownload = lazy(() => import('@/components/home/AppDownload'));
const Newsletter = lazy(() => import('@/components/home/Newsletter'));

export default function Home() {
  return (
    <div className="min-h-screen bg-pearl">
      <Navbar />
      <Suspense fallback={<div className="h-screen bg-obsidian" />}>
        <HeroSection />
      </Suspense>
      <Suspense fallback={<div className="h-40" />}>
        <TrustBar />
        <CategoryGrid />
        <FeaturedListings />
        <HowItWorks />
        <PlatformStats />
        <MapDiscovery />
        <Testimonials />
        <BlogSection />
        <KYCBanner />
        <AppDownload />
        <Newsletter />
      </Suspense>
      <Footer />
    </div>
  );
}
