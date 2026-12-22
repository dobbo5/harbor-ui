import type { Meta, StoryObj } from '@storybook/react-vite'

import { Input } from './input'
import { Label } from './label'

const meta = {
  title: 'Components/Label',
  tags: ['atom'],
  component: Label,
  args: { children: 'Port of call' },
} satisfies Meta<typeof Label>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const WithControl: Story = {
  render: (args) => (
    <div className="grid w-72 gap-2">
      <Label {...args} htmlFor="port" />
      <Input id="port" placeholder="Rotterdam" />
    </div>
  ),
}

export const DisabledControl: Story = {
  tags: ['state'],
  render: (args) => (
    <div className="group grid w-72 gap-2" data-disabled="true">
      <Label {...args} htmlFor="port-disabled" />
      <Input id="port-disabled" disabled />
    </div>
  ),
}
