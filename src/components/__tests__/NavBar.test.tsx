import { render, screen } from '@testing-library/react';
import NavBar from '../NavBar';

test('renders logo text', () => {
  render(<NavBar />);
  expect(screen.getByText(/Logo/i)).toBeInTheDocument();
});
