import { expect, test } from 'vitest';
import { render, screen } from '@testing-library/react';
import {axe} from 'vitest-axe';
import Tab from '../Tab/Tab.component';
import TabBar from './TabBar.component';
import userEvent from '@testing-library/user-event';

const renderTabBar = (selectedTabID?: string) => {
  return render(
    <TabBar selectedTabId={selectedTabID}>
      <Tab label="Tab 1" id="tab1" controls="panel1" ariaLabel="Tab aria label" />
      <Tab label="Tab 2" id="tab2" controls="panel2" ariaLabel="Tab aria label" />
      <Tab label="Tab 3" id="tab3" controls="panel3" ariaLabel="Tab aria label" />
    </TabBar>
  )
}

describe('Tab Bar tests', () => {
  test('Tab Bar renders correctly', () => {
    renderTabBar();
    expect(screen.getByRole('tablist')).toBeInTheDocument();
  })

  test('Tab Bar default pre-selection works correctly', () => {
    renderTabBar();
    expect(screen.getByText('Tab 1').ariaSelected).to.equal('true');
  })

  test('Tab Bar prop pre-selection works correctly', () => {
    renderTabBar('tab2');
    expect(screen.getByText('Tab 1').ariaSelected).to.equal('false');
    expect(screen.getByText('Tab 2').ariaSelected).to.equal('true');
  })

  test('Tab Bar tab click works correctly', async () => {
    renderTabBar();
    expect(screen.getByText('Tab 1').ariaSelected).to.equal('true');
    await userEvent.click(screen.getByText('Tab 2'));
    expect(screen.getByText('Tab 1').ariaSelected).to.equal('false');
    expect(screen.getByText('Tab 2').ariaSelected).to.equal('true');

  })

  test('Tab Bar keyboard navigation works correctly', async () => {
    renderTabBar('tab2');
    const selectedTab = screen.getByText('Tab 2');
    selectedTab.focus()
    expect(document.activeElement?.id).to.equal('tab2');
    // Moving right from 2 to 3
    await userEvent.keyboard('{ArrowRight}')
    expect(document.activeElement?.id).to.equal('tab3');
    // Moving right from 3 back to 1
    await userEvent.keyboard('{ArrowRight}')
    expect(document.activeElement?.id).to.equal('tab1');
    // Moving left from 1 back to 3
    await userEvent.keyboard('{ArrowLeft}')
    expect(document.activeElement?.id).to.equal('tab3');
    // Moving left from 3 back to 2
    await userEvent.keyboard('{ArrowLeft}')
    expect(document.activeElement?.id).to.equal('tab2');
  })

  test('Tab Bar is accessible', async () => {
    render(<>
      <TabBar>
        <Tab label="Tab 1" id="tab1" controls="panel1" ariaLabel="Tab aria label" />
        <Tab label="Tab 2" id="tab2" controls="panel2" ariaLabel="Tab aria label" />
        <Tab label="Tab 3" id="tab3" controls="panel3" ariaLabel="Tab aria label" />
      </TabBar>
      <div role="tabpanel" id="panel1"></div>
      <div role="tabpanel" id="panel2"></div>
      <div role="tabpanel" id="panel3"></div></>);
    const results = await axe(screen.getByRole('tablist'));
    expect(results.violations).toHaveLength(0);
  })
}) 

