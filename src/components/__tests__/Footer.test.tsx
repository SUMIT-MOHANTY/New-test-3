import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Footer from '../Footer';

test('renders footer copyright text', () => {
  render(<Footer />);
  const text = new RegExp(`\\s+${new Date().getFullYear()}`, 'i');
  expect(screen.getByText(text)).toBeInTheDocument();
});
