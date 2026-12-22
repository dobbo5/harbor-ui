import type { Meta, StoryObj } from '@storybook/react-vite'
import { AnchorIcon, ArrowRightIcon, Loader2Icon, PlusIcon } from 'lucide-react'

import { Button } from './button'

const variants = ['default', 'outline', 'secondary', 'ghost', 'destructive', 'link'] as const

const meta = {
  title: 'Components/Button',
  tags: ['atom'],
  component: Button,
  args: { children: 'Book a berth' },
  argTypes: {
    variant: { control: 'select', options: variants },
    size: {
      control: 'select',
      options: ['default', 'xs', 'sm', 'lg', 'icon', 'icon-xs', 'icon-sm', 'icon-lg'],
    },
    disabled: { control: 'boolean' },
  },
} satisfies Meta<typeof Button>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { tags: ['variant'] }
export const Outline: Story = { tags: ['variant'], args: { variant: 'outline' } }
export const Secondary: Story = { tags: ['variant'], args: { variant: 'secondary' } }
export const Ghost: Story = { tags: ['variant'], args: { variant: 'ghost' } }
export const Destructive: Story = { tags: ['variant'], args: { variant: 'destructive', children: 'Cancel booking' } }
export const Link: Story = { tags: ['variant'], args: { variant: 'link', children: 'View manifest' } }
export const Disabled: Story = { tags: ['state'], args: { disabled: true } }

export const Invalid: Story = { tags: ['state'], args: { 'aria-invalid': true } }

export const Sizes: Story = {
  tags: ['variant'],
  render: (args) => (
    <div className="flex flex-wrap items-center gap-3">
      <Button {...args} size="xs">Extra small</Button>
      <Button {...args} size="sm">Small</Button>
      <Button {...args} size="default">Default</Button>
      <Button {...args} size="lg">Large</Button>
    </div>
  ),
}

export const IconSizes: Story = {
  tags: ['variant'],
  render: (args) => (
    <div className="flex items-center gap-3">
      {(['icon-xs', 'icon-sm', 'icon', 'icon-lg'] as const).map((size) => (
        <Button {...args} key={size} size={size} aria-label="Add vessel">
          <PlusIcon />
        </Button>
      ))}
    </div>
  ),
}

export const WithIcons: Story = {
  render: (args) => (
    <div className="flex items-center gap-3">
      <Button {...args}>
        <AnchorIcon data-icon="inline-start" /> Moor vessel
      </Button>
      <Button {...args} variant="outline">
        Next step <ArrowRightIcon data-icon="inline-end" />
      </Button>
    </div>
  ),
}

export const Loading: Story = {
  tags: ['state'],
  args: { disabled: true },
  render: (args) => (
    <Button {...args}>
      <Loader2Icon data-icon="inline-start" className="animate-spin" /> Saving
    </Button>
  ),
}
