import React from 'react';
import Hero from '../components/Hero';
import NavBar from '../components/NavBar';
import Footer from '../components/Footer';

const HomePage: React.FC = () => {
  return (
    <>
      <Hero />
      <NavBar />
      {/* Existing page content can follow here */}
      <Footer />
    </>
  );
};

export default HomePage;
