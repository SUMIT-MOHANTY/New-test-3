import { render, screen } from '@testing-library/react';
import Hero from '../Hero';

test('renders hero title', () => {
  render(<Hero />);
  expect(screen.getByText(/Welcome to Our Landing Page/i)).toBeInTheDocument();
});
