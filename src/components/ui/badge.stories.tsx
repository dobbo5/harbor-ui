import type { Meta, StoryObj } from '@storybook/react-vite'
import { CheckIcon } from 'lucide-react'

import { Badge } from './badge'

const variants = ['default', 'secondary', 'destructive', 'outline', 'ghost', 'link'] as const

const meta = {
  title: 'Components/Badge',
  tags: ['atom'],
  component: Badge,
  args: { children: 'Docked' },
  argTypes: { variant: { control: 'select', options: variants } },
} satisfies Meta<typeof Badge>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Secondary: Story = { args: { variant: 'secondary', children: 'Scheduled' } }
export const Destructive: Story = { args: { variant: 'destructive', children: 'Delayed' } }
export const Outline: Story = { args: { variant: 'outline', children: 'Draft' } }
export const Ghost: Story = { args: { variant: 'ghost', children: 'Archived' } }
export const Link: Story = { args: { variant: 'link', children: 'Details' } }
export const WithIcon: Story = {
  render: (args) => (
    <Badge {...args}>
      <CheckIcon data-icon="inline-start" /> Cleared
    </Badge>
  ),
}
