import type { Meta, StoryObj } from '@storybook/react-vite';

import Tab from '../Tab/Tab.component';
import TabBar from './TabBar.component';
import { TabBarInterface } from './TabBar.interface';
import { TabVariant } from '../Tab/Tab.interface';
import { ReactNode } from 'react';

const getTabs = () => {
    return {
       'Tab Emails': <Tab label="Emails" id="tab1-email" controls="panel1" variant={TabVariant.Pill}></Tab>,
        'Tab Files': <Tab label="Files" id="tab2-files" controls="panel2" variant={TabVariant.Pill}></Tab>,
        'Tab Edits':<Tab label="Edits" id="tab3-edits" controls="panel3" variant={TabVariant.Pill}></Tab>,
        'Tab Dashboard':<Tab label="Dashboard" id="tab4-dashb" controls="panel4" variant={TabVariant.Pill}></Tab>,
        'Tab Messages':<Tab label="Messages" id="tab5-msgs" controls="panel5" variant={TabVariant.Pill}></Tab>
    }
}

const getTabsUnderline = () => {
    return {
       'Tab Emails': <Tab label="Emails" id="tab1-email" controls="panel1" variant={TabVariant.Underline}></Tab>,
        'Tab Files': <Tab label="Files" id="tab2-files" controls="panel2" variant={TabVariant.Underline}></Tab>,
        'Tab Edits':<Tab label="Edits" id="tab3-edits" controls="panel3" variant={TabVariant.Underline}></Tab>,
        'Tab Dashboard':<Tab label="Dashboard" id="tab4-dashb" controls="panel4" variant={TabVariant.Underline}></Tab>,
        'Tab Messages':<Tab label="Messages" id="tab5-msgs" controls="panel5" variant={TabVariant.Underline}></Tab>
    }
}

const meta = {
  component: TabBar,
  title: 'TabBar',
  tags: ['autodocs'],
  //👇 Our exports that end in "Data" are not stories.
  excludeStories: /.*Data$/,
  parameters: {
    layout: 'centered'
  },
  argTypes: {
    
    selectedTabId: {control: 'text', description: 'Works only on first render',},
    children: {
        description: 'Tabs',
        control: 'select',
        options: ['Pills', 'Underlines'],
        mapping: {'Pills': Object.values(getTabs()), 'Underlines': Object.values(getTabsUnderline())}
    }
  }
} satisfies Meta<TabBarInterface & {children: ReactNode[]}>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    name: 'TabBar Pills',
    args: {
        children: Object.values(getTabs())
    },
};

export const PreSelectedTab: Story = {
    name: 'TabBar Pills pre-selected tab',
    args: {
        selectedTabId: 'tab3-edits',
        children: Object.values(getTabs())
    },
};

export const DefaultMobile: Story = {
    name: 'TabBar Pills - Mobile',
    parameters: {layout: 'padded'},
    globals: {
        viewport: {
            value: 'mobile1'
        }
    },
    args: {
        children: Object.values(getTabs())
    },
};

export const PreSelectedTabMobile: Story = {
    name: 'TabBar Pills pre-selected tab - Mobile',
    parameters: {layout: 'padded'},
    globals: {
        viewport: {
            value: 'mobile1'
        }
    },
    args: {
        selectedTabId: 'tab3-edits',
        children: Object.values(getTabs())
    },
};


export const Underline: Story = {
    name: 'TabBar Underlines',
    args: {
        children: Object.values(getTabsUnderline())
    },
};

export const UnderlinePreSelectedTab: Story = {
    name: 'TabBar Underlines pre-selected tab',
    args: {
        selectedTabId: 'tab3-edits',
        children: Object.values(getTabsUnderline())
    },
};

export const UnderlineDefaultMobile: Story = {
    name: 'TabBar Underlines - Mobile',
    parameters: {layout: 'padded'},
    globals: {
        viewport: {
            value: 'mobile1'
        }
    },
    args: {
        children: Object.values(getTabsUnderline())
    },
};

export const UnderlinePreSelectedTabMobile: Story = {
    name: 'TabBar Underlines pre-selected tab - Mobile',
    parameters: {layout: 'padded'},
    globals: {
        viewport: {
            value: 'mobile1'
        }
    },
    args: {
        selectedTabId: 'tab3-edits',
        children: Object.values(getTabsUnderline())
    },
};






