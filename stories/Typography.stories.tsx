import type { Meta, StoryObj } from '@storybook/react'
import { Typography } from '../src/components/Typography'

const meta: Meta<typeof Typography> = {
  title: 'UI Primitives/Typography',
  component: Typography,
  parameters: {
    layout: 'padded',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'body1', 'body2', 'caption', 'overline', 'subtitle1', 'subtitle2'],
    },
    color: {
      control: 'select',
      options: ['primary', 'secondary', 'default', 'muted', 'error'],
    },
    align: {
      control: 'select',
      options: ['left', 'center', 'right', 'justify'],
    },
    as: {
      control: 'select',
      options: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'p', 'span', 'div', 'label'],
    },
  },
}

export default meta
type Story = StoryObj<typeof Typography>

export const Heading1: Story = {
  args: {
    variant: 'h1',
    children: 'Heading 1',
  },
}

export const Heading2: Story = {
  args: {
    variant: 'h2',
    children: 'Heading 2',
  },
}

export const Heading3: Story = {
  args: {
    variant: 'h3',
    children: 'Heading 3',
  },
}

export const Heading4: Story = {
  args: {
    variant: 'h4',
    children: 'Heading 4',
  },
}

export const Heading5: Story = {
  args: {
    variant: 'h5',
    children: 'Heading 5',
  },
}

export const Heading6: Story = {
  args: {
    variant: 'h6',
    children: 'Heading 6',
  },
}

export const Body1: Story = {
  args: {
    variant: 'body1',
    children: 'This is body text (body1). It is used for most text content in the application.',
  },
}

export const Body2: Story = {
  args: {
    variant: 'body2',
    children: 'This is smaller body text (body2). It is used for secondary content.',
  },
}

export const Caption: Story = {
  args: {
    variant: 'caption',
    children: 'This is caption text. Used for metadata or helper text.',
  },
}

export const Overline: Story = {
  args: {
    variant: 'overline',
    children: 'Overline Text',
  },
}

export const Subtitle1: Story = {
  args: {
    variant: 'subtitle1',
    children: 'Subtitle 1',
  },
}

export const Subtitle2: Story = {
  args: {
    variant: 'subtitle2',
    children: 'Subtitle 2',
  },
}

export const PrimaryColor: Story = {
  args: {
    variant: 'h3',
    color: 'primary',
    children: 'Primary Color Text',
  },
}

export const SecondaryColor: Story = {
  args: {
    variant: 'h3',
    color: 'secondary',
    children: 'Secondary Color Text',
  },
}

export const MutedColor: Story = {
  args: {
    variant: 'body1',
    color: 'muted',
    children: 'Muted Color Text',
  },
}

export const ErrorColor: Story = {
  args: {
    variant: 'body1',
    color: 'error',
    children: 'Error Color Text',
  },
}

export const CenterAlign: Story = {
  args: {
    variant: 'h3',
    align: 'center',
    children: 'Center Aligned Text',
  },
}

export const RightAlign: Story = {
  args: {
    variant: 'h3',
    align: 'right',
    children: 'Right Aligned Text',
  },
}

export const AllHeadings: Story = {
  render: () => (
    <div className="space-y-4">
      <Typography variant="h1" as="h1">Heading 1 - The quick brown fox jumps</Typography>
      <Typography variant="h2" as="h2">Heading 2 - The quick brown fox jumps</Typography>
      <Typography variant="h3" as="h3">Heading 3 - The quick brown fox jumps</Typography>
      <Typography variant="h4" as="h4">Heading 4 - The quick brown fox jumps</Typography>
      <Typography variant="h5" as="h5">Heading 5 - The quick brown fox jumps</Typography>
      <Typography variant="h6" as="h6">Heading 6 - The quick brown fox jumps</Typography>
    </div>
  ),
}

export const AllBodyText: Story = {
  render: () => (
    <div className="space-y-4">
      <Typography variant="subtitle1">Subtitle 1 - A subtitle for sections</Typography>
      <Typography variant="subtitle2">Subtitle 2 - A smaller subtitle for sections</Typography>
      <Typography variant="body1">
        Body 1 - Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
        Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
      </Typography>
      <Typography variant="body2">
        Body 2 - Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
        Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
      </Typography>
      <Typography variant="caption">Caption - Additional helper text</Typography>
      <Typography variant="overline">Overline Text</Typography>
    </div>
  ),
}

export const ColorVariants: Story = {
  render: () => (
    <div className="space-y-4">
      <Typography variant="h4" color="default">Default Color</Typography>
      <Typography variant="h4" color="primary">Primary Color</Typography>
      <Typography variant="h4" color="secondary">Secondary Color</Typography>
      <Typography variant="h4" color="muted">Muted Color</Typography>
      <Typography variant="h4" color="error">Error Color</Typography>
    </div>
  ),
}

export const ArticleExample: Story = {
  render: () => (
    <article className="max-w-2xl space-y-4">
      <Typography variant="overline" color="primary">Technology</Typography>
      <Typography variant="h1" as="h1">The Future of Web Development</Typography>
      <Typography variant="subtitle1" color="muted">
        Exploring modern frameworks and best practices
      </Typography>
      <Typography variant="body1">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod 
        tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, 
        quis nostrud exercitation ullamco laboris.
      </Typography>
      <Typography variant="h3" as="h2">Key Concepts</Typography>
      <Typography variant="body1">
        Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore 
        eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.
      </Typography>
      <Typography variant="caption" color="muted">
        Published on January 1, 2024 • 5 min read
      </Typography>
    </article>
  ),
}
