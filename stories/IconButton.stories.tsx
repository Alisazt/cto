import type { Meta, StoryObj } from '@storybook/react'
import { IconButton } from '../src/components/IconButton'

const HeartIcon = (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
    <path d="M9.653 16.915l-.005-.003-.019-.01a20.759 20.759 0 01-1.162-.682 22.045 22.045 0 01-2.582-1.9C4.045 12.733 2 10.352 2 7.5a4.5 4.5 0 018-2.828A4.5 4.5 0 0118 7.5c0 2.852-2.044 5.233-3.885 6.82a22.049 22.049 0 01-3.744 2.582l-.019.01-.005.003h-.002a.739.739 0 01-.69.001l-.002-.001z" />
  </svg>
)

const meta: Meta<typeof IconButton> = {
  title: 'UI Primitives/IconButton',
  component: IconButton,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'destructive', 'outline', 'ghost'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg', 'xl'],
    },
    disabled: {
      control: 'boolean',
    },
  },
}

export default meta
type Story = StoryObj<typeof IconButton>

export const Primary: Story = {
  args: {
    variant: 'primary',
    icon: HeartIcon,
    ariaLabel: 'Like',
  },
}

export const Secondary: Story = {
  args: {
    variant: 'secondary',
    icon: HeartIcon,
    ariaLabel: 'Like',
  },
}

export const Destructive: Story = {
  args: {
    variant: 'destructive',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5">
        <path fillRule="evenodd" d="M8.75 1A2.75 2.75 0 006 3.75v.443c-.795.077-1.584.176-2.365.298a.75.75 0 10.23 1.482l.149-.022.841 10.518A2.75 2.75 0 007.596 19h4.807a2.75 2.75 0 002.742-2.53l.841-10.52.149.023a.75.75 0 00.23-1.482A41.03 41.03 0 0014 4.193V3.75A2.75 2.75 0 0011.25 1h-2.5zM10 4c.84 0 1.673.025 2.5.075V3.75c0-.69-.56-1.25-1.25-1.25h-2.5c-.69 0-1.25.56-1.25 1.25v.325C8.327 4.025 9.16 4 10 4zM8.58 7.72a.75.75 0 00-1.5.06l.3 7.5a.75.75 0 101.5-.06l-.3-7.5zm4.34.06a.75.75 0 10-1.5-.06l-.3 7.5a.75.75 0 101.5.06l.3-7.5z" clipRule="evenodd" />
      </svg>
    ),
    ariaLabel: 'Delete',
  },
}

export const Outline: Story = {
  args: {
    variant: 'outline',
    icon: HeartIcon,
    ariaLabel: 'Like',
  },
}

export const Ghost: Story = {
  args: {
    variant: 'ghost',
    icon: HeartIcon,
    ariaLabel: 'Like',
  },
}

export const Small: Story = {
  args: {
    size: 'sm',
    icon: HeartIcon,
    ariaLabel: 'Like',
  },
}

export const Large: Story = {
  args: {
    size: 'lg',
    icon: HeartIcon,
    ariaLabel: 'Like',
  },
}

export const ExtraLarge: Story = {
  args: {
    size: 'xl',
    icon: HeartIcon,
    ariaLabel: 'Like',
  },
}

export const Disabled: Story = {
  args: {
    disabled: true,
    icon: HeartIcon,
    ariaLabel: 'Like',
  },
}

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex gap-2 items-center">
        <IconButton variant="primary" icon={HeartIcon} ariaLabel="Like" />
        <IconButton variant="secondary" icon={HeartIcon} ariaLabel="Like" />
        <IconButton variant="destructive" icon={HeartIcon} ariaLabel="Like" />
        <IconButton variant="outline" icon={HeartIcon} ariaLabel="Like" />
        <IconButton variant="ghost" icon={HeartIcon} ariaLabel="Like" />
      </div>
      <div className="flex gap-2 items-center">
        <IconButton size="sm" icon={HeartIcon} ariaLabel="Like" />
        <IconButton size="md" icon={HeartIcon} ariaLabel="Like" />
        <IconButton size="lg" icon={HeartIcon} ariaLabel="Like" />
        <IconButton size="xl" icon={HeartIcon} ariaLabel="Like" />
      </div>
    </div>
  ),
  parameters: {
    layout: 'padded',
  },
}
