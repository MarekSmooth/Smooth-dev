import React from 'react';
import Hero from '../components/Hero';
import ProcessSteps from '../components/ProcessSteps';
import HomeServices from '../components/HomeServices';
import WorkShowcase from '../components/WorkShowcase';
import FinalCTA from '../components/FinalCTA';
import { usePageSEO } from '../lib/useSEO';
import { PATHS } from '../routes';

const HomePage: React.FC = () => {
  usePageSEO(PATHS.home);

  return (
    <>
      <Hero />
      <ProcessSteps />
      <HomeServices />
      <WorkShowcase />
      <FinalCTA />
    </>
  );
};

export default HomePage;
