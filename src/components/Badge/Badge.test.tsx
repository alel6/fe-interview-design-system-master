import { expect, test } from 'vitest';
import { render, screen } from '@testing-library/react';
import {axe} from 'vitest-axe';
import Badge from './Badge.component';

test('Badge renders correctly', () => {
  render(<Badge label="Badge" ariaLabel="Badge aria label" />);
  expect(screen.getByText('Badge')).toBeInTheDocument();
})

test('Badge is accessible', async () => {
  render(<Badge label="Badge" ariaLabel="Badge aria label" />);
  const results = await axe(screen.getByText('Badge'));
  expect(results.violations).toHaveLength(0);
})