import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Hero from '../Hero';

test('renders Hero title', () => {
  render(<Hero title="Test Title" subtitle="Subtitle" />);
  expect(screen.getByText('Test Title')).toBeInTheDocument();
});
