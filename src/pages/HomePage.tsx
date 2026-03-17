import React from 'react';
import NavBarResponsive from '@/components/NavBarResponsive';
import Hero from '@/components/Hero';
import Footer from '@/components/Footer';

const HomePage: React.FC = () => {
  return (
    <>
      <NavBarResponsive />
      <Hero title="Welcome to Our Site" subtitle="We build amazing products" />
      <Footer />
    </>
  );
};

export default HomePage;
