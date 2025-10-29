import type { Meta, StoryObj } from '@storybook/react'
import { Avatar, AvatarGroup } from '../src/components/Avatar'

const meta: Meta<typeof Avatar> = {
  title: 'UI Primitives/Avatar',
  component: Avatar,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg', 'xl', '2xl'],
    },
  },
}

export default meta
type Story = StoryObj<typeof Avatar>

export const WithImage: Story = {
  args: {
    src: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
    alt: 'John Doe',
  },
}

export const WithInitials: Story = {
  args: {
    alt: 'John Doe',
  },
}

export const CustomInitials: Story = {
  args: {
    initials: 'AB',
  },
}

export const Fallback: Story = {
  args: {
    fallback: '?',
  },
}

export const ExtraSmall: Story = {
  args: {
    size: 'xs',
    alt: 'John Doe',
  },
}

export const Small: Story = {
  args: {
    size: 'sm',
    alt: 'John Doe',
  },
}

export const Medium: Story = {
  args: {
    size: 'md',
    alt: 'John Doe',
  },
}

export const Large: Story = {
  args: {
    size: 'lg',
    alt: 'John Doe',
  },
}

export const ExtraLarge: Story = {
  args: {
    size: 'xl',
    alt: 'John Doe',
  },
}

export const DoubleExtraLarge: Story = {
  args: {
    size: '2xl',
    alt: 'John Doe',
  },
}

export const AllSizes: Story = {
  render: () => (
    <div className="flex gap-4 items-center">
      <Avatar size="xs" alt="John Doe" />
      <Avatar size="sm" alt="John Doe" />
      <Avatar size="md" alt="John Doe" />
      <Avatar size="lg" alt="John Doe" />
      <Avatar size="xl" alt="John Doe" />
      <Avatar size="2xl" alt="John Doe" />
    </div>
  ),
  parameters: {
    layout: 'padded',
  },
}

export const WithImages: Story = {
  render: () => (
    <div className="flex gap-4 items-center">
      <Avatar 
        size="lg" 
        src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop" 
        alt="John Doe" 
      />
      <Avatar 
        size="lg" 
        src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop" 
        alt="Jane Smith" 
      />
      <Avatar 
        size="lg" 
        src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop" 
        alt="Mike Johnson" 
      />
    </div>
  ),
  parameters: {
    layout: 'padded',
  },
}

export const Group: Story = {
  render: () => (
    <AvatarGroup max={3} size="md">
      <Avatar 
        src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop" 
        alt="John Doe" 
      />
      <Avatar 
        src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop" 
        alt="Jane Smith" 
      />
      <Avatar 
        src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop" 
        alt="Mike Johnson" 
      />
      <Avatar alt="Sarah Wilson" />
      <Avatar alt="Tom Brown" />
    </AvatarGroup>
  ),
  parameters: {
    layout: 'padded',
  },
}

export const LargeGroup: Story = {
  render: () => (
    <AvatarGroup max={5} size="lg">
      <Avatar 
        src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop" 
        alt="John Doe" 
      />
      <Avatar 
        src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop" 
        alt="Jane Smith" 
      />
      <Avatar 
        src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop" 
        alt="Mike Johnson" 
      />
      <Avatar alt="Sarah Wilson" />
      <Avatar alt="Tom Brown" />
      <Avatar alt="Emily Davis" />
      <Avatar alt="David Lee" />
      <Avatar alt="Lisa Garcia" />
    </AvatarGroup>
  ),
  parameters: {
    layout: 'padded',
  },
}
