import React from 'react';
import { Hero } from '../components';
import { NavBar } from '../components';
import { Footer } from '../components';

export const HomePage: React.FC = () => (
  <>
    <NavBar />
    <Hero />
    <Footer />
  </>
);
