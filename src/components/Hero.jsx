import React from 'react';
import styles from './Hero.module.css';

const Hero = () => (
  <section className={styles['hero-container']}>
    <h1 className={styles['hero-title']}>Welcome to Our Site</h1>
    <p className={styles['hero-subtitle']}>Your tagline goes here.</p>
  </section>
);

export default Hero;
