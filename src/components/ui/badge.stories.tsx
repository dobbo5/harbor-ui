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

export const Default: Story = { tags: ['variant'] }
export const Secondary: Story = { tags: ['variant'], args: { variant: 'secondary', children: 'Scheduled' } }
export const Destructive: Story = { tags: ['variant'], args: { variant: 'destructive', children: 'Delayed' } }
export const Outline: Story = { tags: ['variant'], args: { variant: 'outline', children: 'Draft' } }
export const Ghost: Story = { tags: ['variant'], args: { variant: 'ghost', children: 'Archived' } }
export const Link: Story = { tags: ['variant'], args: { variant: 'link', children: 'Details' } }
export const Invalid: Story = { tags: ['state'], args: { 'aria-invalid': true } }
export const WithIcon: Story = {
  render: (args) => (
    <Badge {...args}>
      <CheckIcon data-icon="inline-start" /> Cleared
    </Badge>
  ),
}
