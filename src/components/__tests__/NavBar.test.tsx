import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter, MemoryRouter } from 'react-router-dom';
import NavBar from '../NavBar';

test('renders all nav links', () => {
  render(
    <BrowserRouter>
      <NavBar />
    </BrowserRouter>
  );
  expect(screen.getByRole('link', { name: /home/i })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /about/i })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: /contact/i })).toBeInTheDocument();
});

test('clicking a link sets active state', () => {
  render(
    <MemoryRouter initialEntries={['/']}>
      <NavBar />
    </MemoryRouter>
  );
  const aboutLink = screen.getByRole('link', { name: /about/i });
  fireEvent.click(aboutLink);
  expect(aboutLink).toHaveAttribute('aria-current', 'page');
});

test('responsive toggle shows menu', () => {
  render(
    <BrowserRouter>
      <NavBar />
    </BrowserRouter>
  );
  const toggleBtn = screen.getByRole('button', { name: /menu/i });
  fireEvent.click(toggleBtn);
  const responsiveMenu = screen.getByRole('list');
  expect(responsiveMenu).toBeInTheDocument();
});
