import type { Meta, StoryObj } from '@storybook/react'
import { GradientBadge } from '../src/components/GradientBadge'

const meta: Meta<typeof GradientBadge> = {
  title: 'UI Primitives/GradientBadge',
  component: GradientBadge,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    gradient: {
      control: 'select',
      options: ['primary', 'sunset', 'ocean', 'forest', 'fire', 'lavender', 'midnight', 'gold'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg', 'xl'],
    },
    animated: {
      control: 'boolean',
    },
  },
}

export default meta
type Story = StoryObj<typeof GradientBadge>

export const Primary: Story = {
  args: {
    gradient: 'primary',
    children: 'Primary',
  },
}

export const Sunset: Story = {
  args: {
    gradient: 'sunset',
    children: 'Sunset',
  },
}

export const Ocean: Story = {
  args: {
    gradient: 'ocean',
    children: 'Ocean',
  },
}

export const Forest: Story = {
  args: {
    gradient: 'forest',
    children: 'Forest',
  },
}

export const Fire: Story = {
  args: {
    gradient: 'fire',
    children: 'Fire',
  },
}

export const Lavender: Story = {
  args: {
    gradient: 'lavender',
    children: 'Lavender',
  },
}

export const Midnight: Story = {
  args: {
    gradient: 'midnight',
    children: 'Midnight',
  },
}

export const Gold: Story = {
  args: {
    gradient: 'gold',
    children: 'Gold',
  },
}

export const Small: Story = {
  args: {
    size: 'sm',
    children: 'Small',
  },
}

export const Large: Story = {
  args: {
    size: 'lg',
    children: 'Large',
  },
}

export const ExtraLarge: Story = {
  args: {
    size: 'xl',
    children: 'Extra Large',
  },
}

export const Animated: Story = {
  args: {
    animated: true,
    children: 'Animated',
  },
}

export const WithIcon: Story = {
  args: {
    gradient: 'gold',
    children: 'Premium',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
        <path fillRule="evenodd" d="M10.868 2.884c-.321-.772-1.415-.772-1.736 0l-1.83 4.401-4.753.381c-.833.067-1.171 1.107-.536 1.651l3.62 3.102-1.106 4.637c-.194.813.691 1.456 1.405 1.02L10 15.591l4.069 2.485c.713.436 1.598-.207 1.404-1.02l-1.106-4.637 3.62-3.102c.635-.544.297-1.584-.536-1.65l-4.752-.382-1.831-4.401z" clipRule="evenodd" />
      </svg>
    ),
  },
}

export const AllGradients: Story = {
  render: () => (
    <div className="flex flex-wrap gap-3">
      <GradientBadge gradient="primary">Primary</GradientBadge>
      <GradientBadge gradient="sunset">Sunset</GradientBadge>
      <GradientBadge gradient="ocean">Ocean</GradientBadge>
      <GradientBadge gradient="forest">Forest</GradientBadge>
      <GradientBadge gradient="fire">Fire</GradientBadge>
      <GradientBadge gradient="lavender">Lavender</GradientBadge>
      <GradientBadge gradient="midnight">Midnight</GradientBadge>
      <GradientBadge gradient="gold">Gold</GradientBadge>
    </div>
  ),
  parameters: {
    layout: 'padded',
  },
}

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-wrap gap-3 items-center">
      <GradientBadge size="sm" gradient="primary">Small</GradientBadge>
      <GradientBadge size="md" gradient="primary">Medium</GradientBadge>
      <GradientBadge size="lg" gradient="primary">Large</GradientBadge>
      <GradientBadge size="xl" gradient="primary">Extra Large</GradientBadge>
    </div>
  ),
  parameters: {
    layout: 'padded',
  },
}

export const UseCases: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex gap-2">
        <GradientBadge gradient="gold" icon={
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
            <path fillRule="evenodd" d="M10.868 2.884c-.321-.772-1.415-.772-1.736 0l-1.83 4.401-4.753.381c-.833.067-1.171 1.107-.536 1.651l3.62 3.102-1.106 4.637c-.194.813.691 1.456 1.405 1.02L10 15.591l4.069 2.485c.713.436 1.598-.207 1.404-1.02l-1.106-4.637 3.62-3.102c.635-.544.297-1.584-.536-1.65l-4.752-.382-1.831-4.401z" clipRule="evenodd" />
          </svg>
        }>Premium</GradientBadge>
        <GradientBadge gradient="fire" animated>Hot</GradientBadge>
        <GradientBadge gradient="forest">New</GradientBadge>
        <GradientBadge gradient="sunset">Featured</GradientBadge>
      </div>
    </div>
  ),
  parameters: {
    layout: 'padded',
  },
}
