import React from 'react';
import Services from '../components/Services';
import { usePageSEO } from '../lib/useSEO';
import { PATHS } from '../routes';

const ServicesPage: React.FC = () => {
  usePageSEO(PATHS.services);
  return <Services />;
};

export default ServicesPage;
