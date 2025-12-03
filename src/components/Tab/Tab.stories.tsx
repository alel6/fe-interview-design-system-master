import type { Meta, StoryObj } from '@storybook/react-vite';

import Badge from '../Badge/Badge.component';
import { TabInterface, TabVariant } from './Tab.interface';
import { ReactNode } from 'react';
import Tab from './Tab.component';
import { BadgeStatus } from '../Badge/Badge.interface';
import TabBarContext from '../TabBar/TabBar.context';

const getBadges = () => {
    return {
        'Badge Neutral': <Badge label="Badge" ariaLabel="This is the aria label" status={BadgeStatus.Neutral}></Badge>, 
        'Badge Success': <Badge label="Badge" ariaLabel="This is the aria label" status={BadgeStatus.Success}></Badge>, 
        'Badge Error': <Badge label="Badge" ariaLabel="This is the aria label" status={BadgeStatus.Error}></Badge>
    }
}

const meta = {
  component: Tab,
  title: 'Tab',
  tags: ['autodocs'],
  //👇 Our exports that end in "Data" are not stories.
  excludeStories: /.*Data$/,
  parameters: {
    layout: 'centered'
  },
  decorators: [
    (Story) => (
      <TabBarContext value="selected-tab1">
        {/* 👇 Decorators in Storybook also accept a function. Replace <Story/> with Story() to enable it  */}
        <Story />
      </TabBarContext>
    ),
  ],
  argTypes: {
    label: {control: 'text'},
    ariaLabel: {control: 'text'},
    id: {control: 'text'},
    controls: {control: 'text'},
    variant: {
        description: 'pill | underline',
        control: 'select',
        options: Object.values(TabVariant)
    },
    children: {
        description: 'Badges',
        control: 'select',
       options: Object.keys(getBadges()),
        mapping: getBadges()
    }
  }
} satisfies Meta<TabInterface & {children?: ReactNode[]}>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    name: 'Tab Pill (Default)',
    args: {
        label: 'Label',
        id: 'tab1',
        controls: 'panel1',
        ariaLabel: 'This is the aria label',
        children: []
    }
};

export const DefaultHover: Story = {
    name: 'Tab Pill (Default) - Hover',
    parameters: {
        pseudo:{hover: true}
    },
    args: {
        label: 'Label',
        id: 'tab1',
        controls: 'panel1',
        ariaLabel: 'This is the aria label',
        children: []
    }
};

export const DefaultActive: Story = {
    name: 'Tab Pill (Default) - Active',
    parameters: {
        pseudo:{active: true}
    },
    args: {
        label: 'Label',
        id: 'tab1',
        controls: 'panel1',
        ariaLabel: 'This is the aria label',
        children: []
    }
};

export const DefaultFocus: Story = {
    name: 'Tab Pill (Default) - Focus',
    parameters: {
        pseudo:{focusVisible: true}
    },
    args: {
        label: 'Label',
        id: 'tab1',
        controls: 'panel1',
        ariaLabel: 'This is the aria label',
        children: []
    }
};

export const DefaultBadge: Story = {
    name: 'Tab Pill with Badge',
    args: {
        label: 'Label',
        id: 'tab1',
        controls: 'panel1',
        ariaLabel: 'This is the aria label',
        children: [getBadges()['Badge Success']]
    }
};

export const Selected: Story = {
    name: 'Tab Pill Selected',
    args: {
        label: 'Label',
        id: 'selected-tab1',
        controls: 'panel1',
        ariaLabel: 'This is the aria label',
        children: []
    }
};

export const SelectedHover: Story = {
    name: 'Tab Pill Selected - Hover',
    parameters: {
        pseudo:{hover: true}
    },
    args: {
        label: 'Label',
        id: 'selected-tab1',
        controls: 'panel1',
        ariaLabel: 'This is the aria label',
        children: []
    }
};

export const SelectedActive: Story = {
    name: 'Tab Pill Selected - Active',
    parameters: {
        pseudo:{active: true}
    },
    args: {
        label: 'Label',
        id: 'selected-tab1',
        controls: 'panel1',
        ariaLabel: 'This is the aria label',
        children: []
    }
};

export const SelectedFocus: Story = {
    name: 'Tab Pill Selected - Focus',
    parameters: {
        pseudo:{focusVisible: true}
    },
    args: {
        label: 'Label',
        id: 'selected-tab1',
        controls: 'panel1',
        ariaLabel: 'This is the aria label',
        children: []
    }
};

export const SelectedBadge: Story = {
    name: 'Tab Pill Selected with Badge',
    args: {
        label: 'Label',
        id: 'selected-tab1',
        controls: 'panel1',
        ariaLabel: 'This is the aria label',
        children: [getBadges()['Badge Success']]
    }
};

export const DefaultMobile: Story = {
    name: 'Tab Pill (Default) - Mobile',
    globals: {
        viewport: {
            value: 'mobile1'
        }
    },
    args: {
        label: 'Label',
        id: 'tab1',
        controls: 'panel1',
        ariaLabel: 'This is the aria label',
        children: []
    }
};

export const DefaultBadgeMobile: Story = {
    name: 'Tab Pill with Badge - Mobile',
    globals: {
        viewport: {
            value: 'mobile1'
        }
    },
    args: {
        label: 'Label',
        id: 'tab1',
        controls: 'panel1',
        ariaLabel: 'This is the aria label',
        children: [getBadges()['Badge Success']]
    }
};

export const SelectedMobile: Story = {
    name: 'Tab Pill Selected - Mobile',
    globals: {
        viewport: {
            value: 'mobile1'
        }
    },
    args: {
        label: 'Label',
        id: 'selected-tab1',
        controls: 'panel1',
        ariaLabel: 'This is the aria label',
        children: []
    }
};

export const SelectedBadgeMobile: Story = {
    name: 'Tab Pill Selected with Badge - Mobile',
    globals: {
        viewport: {
            value: 'mobile1'
        }
    },
    args: {
        label: 'Label',
        id: 'selected-tab1',
        controls: 'panel1',
        ariaLabel: 'This is the aria label',
        children: [getBadges()['Badge Success']]
    }
};


export const Underline: Story = {
    name: 'Tab Underline',
    args: {
        label: 'Label',
        id: 'tab1',
        controls: 'panel1',
        ariaLabel: 'This is the aria label',
        variant: TabVariant.Underline
    }
};

export const UnderlineHover: Story = {
    name: 'Tab Underline - Hover',
    parameters: {pseudo:{hover: true}},
    args: {
        label: 'Label',
        id: 'tab1',
        controls: 'panel1',
        ariaLabel: 'This is the aria label',
        variant: TabVariant.Underline
    }
};

export const UnderlineActive: Story = {
    name: 'Tab Underline - Active',
    parameters: {pseudo:{active: true}},
    args: {
        label: 'Label',
        id: 'tab1',
        controls: 'panel1',
        ariaLabel: 'This is the aria label',
        variant: TabVariant.Underline
    }
};

export const UnderlineFocus: Story = {
    name: 'Tab Underline - Focus',
    parameters: {pseudo:{focusVisible: true}},
    args: {
        label: 'Label',
        id: 'tab1',
        controls: 'panel1',
        ariaLabel: 'This is the aria label',
        variant: TabVariant.Underline
    }
};

export const UnderlineBadge: Story = {
    name: 'Tab Underline with Badge',
    args: {
        label: 'Label',
        id: 'tab1',
        controls: 'panel1',
        ariaLabel: 'This is the aria label',
        variant: TabVariant.Underline,
        children: [getBadges()['Badge Error']]
    }
};

export const UnderlineSelected: Story = {
    name: 'Tab Underline Selected',
    args: {
        label: 'Label',
        id: 'selected-tab1',
        controls: 'panel1',
        ariaLabel: 'This is the aria label',
        variant: TabVariant.Underline
    }
};

export const UnderlineSelectedHover: Story = {
    name: 'Tab Underline Selected - Hover',
    parameters:{pseudo:{hover: true}},
    args: {
        label: 'Label',
        id: 'selected-tab1',
        controls: 'panel1',
        ariaLabel: 'This is the aria label',
        variant: TabVariant.Underline
    }
};

export const UnderlineSelectedActive: Story = {
    name: 'Tab Underline Selected - Active',
    parameters:{pseudo:{active: true}},
    args: {
        label: 'Label',
        id: 'selected-tab1',
        controls: 'panel1',
        ariaLabel: 'This is the aria label',
        variant: TabVariant.Underline
    }
};

export const UnderlineSelectedFocus: Story = {
    name: 'Tab Underline Selected - Focus',
    parameters:{pseudo:{focusVisible: true}},
    args: {
        label: 'Label',
        id: 'selected-tab1',
        controls: 'panel1',
        ariaLabel: 'This is the aria label',
        variant: TabVariant.Underline
    }
};

export const UnderlineSelectedBadge: Story = {
    name: 'Tab Underline Selected with Badge',
    args: {
        label: 'Label',
        id: 'selected-tab1',
        controls: 'panel1',
        ariaLabel: 'This is the aria label',
        variant: TabVariant.Underline,
        children: [getBadges()['Badge Error']]
    }
};

export const UnderlineMobile: Story = {
    name: 'Tab Underline - Mobile',
    globals: {
        viewport: {
            value: 'mobile1'
        }
    },
    args: {
        label: 'Label',
        id: 'tab1',
        controls: 'panel1',
        ariaLabel: 'This is the aria label',
        variant: TabVariant.Underline
    }
};

export const UnderlineBadgeMobile: Story = {
    name: 'Tab Underline with Badge - Mobile',
    globals: {
        viewport: {
            value: 'mobile1'
        }
    },
    args: {
        label: 'Label',
        id: 'tab1',
        controls: 'panel1',
        ariaLabel: 'This is the aria label',
        variant: TabVariant.Underline,
        children: [getBadges()['Badge Error']]
    }
};

export const UnderlineSelectedMobile: Story = {
    name: 'Tab Underline Selected - Mobile',
    globals: {
        viewport: {
            value: 'mobile1'
        }
    },
    args: {
        label: 'Label',
        id: 'selected-tab1',
        controls: 'panel1',
        ariaLabel: 'This is the aria label',
        variant: TabVariant.Underline
    }
};

export const UnderlineSelectedBadgeMobile: Story = {
    name: 'Tab Underline Selected with Badge - Mobile',
    globals: {
        viewport: {
            value: 'mobile1'
        }
    },
    args: {
        label: 'Label',
        id: 'selected-tab1',
        controls: 'panel1',
        ariaLabel: 'This is the aria label',
        variant: TabVariant.Underline,
        children: [getBadges()['Badge Error']]
    }
};


