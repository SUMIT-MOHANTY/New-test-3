import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from '../App';
import routes from '../routes';

test('renders HomePage on default route', () => {
  render(
    <MemoryRouter initialEntries={['/']}>
      <App />
    </MemoryRouter>
  );
  // Simple check: Hero component should be present
  expect(screen.getByText(/Welcome to Our Landing Page/i)).toBeInTheDocument();
});
