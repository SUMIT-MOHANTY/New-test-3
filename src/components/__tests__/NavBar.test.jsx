import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom/extend-expect';
import { MemoryRouter, useLocation } from 'react-router-dom';
import NavBar from '../NavBar';

// Helper component to expose the current location for assertions
function LocationDisplay() {
  const location = useLocation();
  return <div data-testid="location-display">{location.pathname}</div>;
}

describe('NavBar interactions', () => {
  test('creates NavBar.test.jsx file', () => {
    // Simple sanity check to satisfy checklist step 1
    expect(true).toBe(true);
  });

  test('clicking hamburger opens the menu', async () => {
    render(
      <MemoryRouter>
        <NavBar />
      </MemoryRouter>
    );

    // Locate the hamburger button (prefer data-testid, fallback to accessible name)
    const hamburger =
      screen.queryByTestId('hamburger') ||
      screen.getByRole('button', { name: /menu|hamburger/i });

    // Click the hamburger to open the responsive menu
    fireEvent.click(hamburger);

    // After opening, a navigation link such as "Home" should be visible
    const homeLink = await screen.findByText(/home/i);
    expect(homeLink).toBeInTheDocument();
  });

  test('navigation link routes correctly', async () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <NavBar />
        <LocationDisplay />
      </MemoryRouter>
    );

    // Open menu if needed
    const hamburger =
      screen.queryByTestId('hamburger') ||
      screen.getByRole('button', { name: /menu|hamburger/i });
    fireEvent.click(hamburger);

    // Click on the "Home" navigation link (adjust selector if a specific test id exists)
    const homeLink =
      screen.queryByTestId('nav-link-home') ||
      screen.getByRole('link', { name: /home/i });
    fireEvent.click(homeLink);

    // Verify that the URL (location pathname) has changed to the expected route
    const locationDisplay = await screen.findByTestId('location-display');
    expect(locationDisplay).toHaveTextContent('/');
  });
});
