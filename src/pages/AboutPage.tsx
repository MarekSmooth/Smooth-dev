import React from 'react';
import About from '../components/About';
import { usePageSEO } from '../lib/useSEO';
import { PATHS } from '../routes';

const AboutPage: React.FC = () => {
  usePageSEO(PATHS.about);
  return <About />;
};

export default AboutPage;
