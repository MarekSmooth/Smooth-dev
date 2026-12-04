import React from 'react';
import Contact from '../components/Contact';
import { usePageSEO } from '../lib/useSEO';
import { PATHS } from '../routes';

const ContactPage: React.FC = () => {
  usePageSEO(PATHS.contact);
  return <Contact />;
};

export default ContactPage;
