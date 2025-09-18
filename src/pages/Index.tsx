
import React from 'react';
import Header from '@/components/Header';
import HeroSectionClean from '@/components/HeroSectionClean';
import DashboardSection from '@/components/DashboardSection';
import KPIsSection from '@/components/KPIsSection';
import ResultsSection from '@/components/ResultsSection';
import ContactSales from '@/components/Pricing';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Header />
      <main>
        <HeroSectionClean />
        <ResultsSection />
        <KPIsSection />
        <DashboardSection />
        <ContactSales />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
