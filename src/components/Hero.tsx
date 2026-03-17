import React from 'react';

export const Hero: React.FC = () => {
  return (
    <section className="hero" data-testid="hero-section">
      <h1 className="hero-title">Your Product Name</h1>
      <p className="hero-subtitle">
        A concise, compelling tagline that communicates value instantly.
      </p>
      <button className="hero-cta" type="button">
        Get Started
      </button>
    </section>
  );
};

export default Hero;
