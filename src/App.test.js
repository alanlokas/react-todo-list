import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import App from './App';

test('renders loading or spendwise brand', () => {
  render(<App />);
  const element = screen.getByText(/Loading|SpendWise|Welcome/i);
  expect(element).toBeInTheDocument();
});
