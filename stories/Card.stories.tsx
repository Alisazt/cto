import type { Meta, StoryObj } from '@storybook/react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '../src/components/Card'
import { Button } from '../src/components/Button'

const meta: Meta<typeof Card> = {
  title: 'UI Primitives/Card',
  component: Card,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['default', 'elevated', 'outlined', 'filled'],
    },
    padding: {
      control: 'select',
      options: ['none', 'sm', 'md', 'lg', 'xl'],
    },
    interactive: {
      control: 'boolean',
    },
  },
}

export default meta
type Story = StoryObj<typeof Card>

export const Default: Story = {
  args: {
    children: (
      <>
        <CardHeader>
          <CardTitle>Card Title</CardTitle>
          <CardDescription>This is a card description that provides context.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>This is the main content of the card. It can contain any type of content.</p>
        </CardContent>
      </>
    ),
  },
}

export const Elevated: Story = {
  args: {
    variant: 'elevated',
    children: (
      <>
        <CardHeader>
          <CardTitle>Elevated Card</CardTitle>
          <CardDescription>This card has more shadow on hover.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Hover over this card to see the elevation effect.</p>
        </CardContent>
      </>
    ),
  },
}

export const Outlined: Story = {
  args: {
    variant: 'outlined',
    children: (
      <>
        <CardHeader>
          <CardTitle>Outlined Card</CardTitle>
          <CardDescription>This card has a more prominent border.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>A simple card with an outlined style.</p>
        </CardContent>
      </>
    ),
  },
}

export const Filled: Story = {
  args: {
    variant: 'filled',
    children: (
      <>
        <CardHeader>
          <CardTitle>Filled Card</CardTitle>
          <CardDescription>This card has a gray background.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>Perfect for creating visual hierarchy.</p>
        </CardContent>
      </>
    ),
  },
}

export const Interactive: Story = {
  args: {
    interactive: true,
    children: (
      <>
        <CardHeader>
          <CardTitle>Interactive Card</CardTitle>
          <CardDescription>Click me!</CardDescription>
        </CardHeader>
        <CardContent>
          <p>This card responds to hover and click events.</p>
        </CardContent>
      </>
    ),
  },
}

export const WithFooter: Story = {
  args: {
    children: (
      <>
        <CardHeader>
          <CardTitle>Card with Footer</CardTitle>
          <CardDescription>This card includes action buttons in the footer.</CardDescription>
        </CardHeader>
        <CardContent>
          <p>The card content goes here with some information for the user.</p>
        </CardContent>
        <CardFooter>
          <Button variant="outline" size="sm">Cancel</Button>
          <Button size="sm" className="ml-2">Confirm</Button>
        </CardFooter>
      </>
    ),
  },
}

export const NoPadding: Story = {
  args: {
    padding: 'none',
    children: (
      <div>
        <img 
          src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=200&fit=crop" 
          alt="Landscape" 
          className="w-full h-48 object-cover rounded-t-lg"
        />
        <div className="p-4">
          <CardHeader>
            <CardTitle>Image Card</CardTitle>
            <CardDescription>A card with an image and no default padding.</CardDescription>
          </CardHeader>
          <CardContent>
            <p>Perfect for image galleries or product cards.</p>
          </CardContent>
        </div>
      </div>
    ),
  },
}

export const ProductCard: Story = {
  render: () => (
    <Card variant="elevated" className="w-80">
      <div className="aspect-square overflow-hidden rounded-t-lg">
        <img 
          src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop" 
          alt="Product" 
          className="w-full h-full object-cover hover:scale-105 transition-transform"
        />
      </div>
      <CardHeader>
        <CardTitle>Premium Watch</CardTitle>
        <CardDescription>$299.99</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-gray-600">
          A sophisticated timepiece with modern design and advanced features.
        </p>
      </CardContent>
      <CardFooter>
        <Button fullWidth>Add to Cart</Button>
      </CardFooter>
    </Card>
  ),
  parameters: {
    layout: 'padded',
  },
}

export const CardGrid: Story = {
  render: () => (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-5xl">
      {[1, 2, 3].map((i) => (
        <Card key={i} variant="elevated">
          <CardHeader>
            <CardTitle>Feature {i}</CardTitle>
            <CardDescription>Amazing feature description</CardDescription>
          </CardHeader>
          <CardContent>
            <p>This is a great feature that will help you accomplish your goals.</p>
          </CardContent>
        </Card>
      ))}
    </div>
  ),
  parameters: {
    layout: 'padded',
  },
}
