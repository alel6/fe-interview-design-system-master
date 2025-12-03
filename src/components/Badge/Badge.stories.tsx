import type { Meta, StoryObj } from '@storybook/react-vite';
import Badge from './Badge.component';
import { BadgeInterface, BadgeStatus } from './Badge.interface';


const meta = {
  component: Badge,
  title: 'Badge',
  tags: ['autodocs'],
  //👇 Our exports that end in "Data" are not stories.
  excludeStories: /.*Data$/,
  parameters: {
    layout: 'centered'
  },
  argTypes: {
    label: {control: 'text'},
    ariaLabel: {control: 'text'},
    status: {
        description: 'neutral | success | error',
        control: 'select',
        options: Object.values(BadgeStatus)
    }
  }
} satisfies Meta<BadgeInterface>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
    name: 'Badge Neutral (Default)',
    args: {
        label: 'Badge',
        ariaLabel: 'This is the aria label'
    },
};

export const Error: Story = {
    name: 'Badge Error',
    args: {
        label: 'Badge',
        ariaLabel: 'This is the aria label',
        status: BadgeStatus.Error
    },
};

export const Success: Story = {
    name: 'Badge Success',
    args: {
        label: 'Badge',
        ariaLabel: 'This is the aria label',
        status: BadgeStatus.Success
    },
};

export const DefaultMobile: Story = {
    name: 'Badge Neutral (Default) - Mobile',
    globals: {
        viewport: {
            value: 'mobile1'
        }
    },
    args: {
        label: 'Badge',
        ariaLabel: 'This is the aria label'
    },
};

export const ErrorMobile: Story = {
    name: 'Badge Error - Mobile',
    globals: {
        viewport: {
            value: 'mobile1'
        }
    },
    args: {
        label: 'Badge',
        ariaLabel: 'This is the aria label',
        status: BadgeStatus.Error
    },
};

export const SuccessMobile: Story = {
    name: 'Badge Success - Mobile',
    globals: {
        viewport: {
            value: 'mobile1'
        }
    },
    args: {
        label: 'Badge',
        ariaLabel: 'This is the aria label',
        status: BadgeStatus.Success
    },
};