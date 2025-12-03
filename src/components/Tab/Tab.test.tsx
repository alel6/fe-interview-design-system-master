import { expect, test } from 'vitest';
import { render, screen } from '@testing-library/react';
import {axe} from 'vitest-axe';
import Tab from './Tab.component';
import TabBarContext from '../TabBar/TabBar.context'


test('Tab renders correctly', () => {
  render(<Tab label="Tab 1" id="tab1" controls="panel1" ariaLabel="Tab aria label" />);
  expect(screen.getByText('Tab 1')).toBeInTheDocument();
})

test('Tab selected renders correctly', () => {
  render(<TabBarContext.Provider value="tab1">
    <Tab label="Tab 1" id="tab1" controls="panel1" ariaLabel="Tab aria label" />
  </TabBarContext.Provider>);
  expect(screen.getByText('Tab 1').ariaSelected).to.equal('true');
})

test('Tab is accessible', async () => {
  render(<div role="tablist"><Tab label="Tab 1" id="tab1" controls="panel1" ariaLabel="Tab aria label" /></div>);
  const results = await axe(screen.getByText('Tab 1'));
  expect(results.violations).toHaveLength(0);
})