import React from 'react';
import Hero from '../components/landing/Hero';
import StatsSection from '../components/landing/StatsSection';
import HumanEdgeSection from '../components/landing/HumanEdgeSection';
import KidsSection from '../components/landing/KidsSection';
import ProSection from '../components/landing/ProSection';

const LandingPage: React.FC = () => {
  return (
    <>
      <Hero />
      <StatsSection />
      <HumanEdgeSection />
      <KidsSection />
      <ProSection />
    </>
  );
};

export default LandingPage;
