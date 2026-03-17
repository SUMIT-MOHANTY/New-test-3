import React from 'react';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import AppRouter from '../router';

test('renders Home component for "/" route', () => {
  render(
    <MemoryRouter initialEntries={['/']}>
      <AppRouter />
    </MemoryRouter>
  );
  expect(screen.getByText(/home page/i)).toBeInTheDocument();
});

test('renders About component for "/about" route', () => {
  render(
    <MemoryRouter initialEntries={['/about']}>
      <AppRouter />
    </MemoryRouter>
  );
  expect(screen.getByText(/about us/i)).toBeInTheDocument();
});
