// AUTO-GENERATED: Hero component unit tests
import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Hero from '../Hero';

describe('Hero component', () => {
  test('renders the main heading', () => {
    render(<Hero />);
    const heading = screen.getByRole('heading');
    expect(heading).toBeInTheDocument();
  });

  test('matches snapshot', () => {
    const { asFragment } = render(<Hero />);
    expect(asFragment()).toMatchSnapshot();
  });
});
