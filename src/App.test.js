import { render, screen } from '@testing-library/react';

import NpmApp from './NpmApp';

test('renders learn react link', () => {
  render(<NpmApp />);
  const linkElement = screen.getByText(/learn react/i);
  expect(linkElement).toBeInTheDocument();
});
