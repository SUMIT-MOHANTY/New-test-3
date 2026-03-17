import React from 'react';
import NavBar from '../components/NavBar';
import Hero from '../components/Hero';
import Footer from '../components/Footer';

const HomePage: React.FC = () => {
  return (
    <main>
      <NavBar />
      <Hero />
      <Footer />
    </main>
  );
};

export default HomePage;
