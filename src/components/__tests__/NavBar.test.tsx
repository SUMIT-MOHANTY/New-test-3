import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { MemoryRouter } from 'react-router-dom';
import NavBar from '../NavBar';

test('renders Home link with correct href', () => {
  render(
    <MemoryRouter>
      <NavBar />
    </MemoryRouter>
  );
  const link = screen.getByRole('link', { name: /home/i });
  expect(link).toBeInTheDocument();
  expect(link).toHaveAttribute('href', '/');
});
