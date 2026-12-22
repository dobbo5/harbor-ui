import type { Meta, StoryObj } from '@storybook/react-vite'

import { Input } from './input'
import { Label } from './label'

const meta = {
  title: 'Components/Input',
  tags: ['atom'],
  component: Input,
  args: { placeholder: 'Vessel name', 'aria-label': 'Vessel name' },
  decorators: [(Story) => <div className="w-72"><Story /></div>],
} satisfies Meta<typeof Input>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { tags: ['state'] }
export const Filled: Story = { tags: ['state'], args: { defaultValue: 'Northern Gannet' } }
export const Disabled: Story = { tags: ['state'], args: { disabled: true } }
export const Invalid: Story = { tags: ['state'], args: { 'aria-invalid': true, defaultValue: '??' } }
export const File: Story = { args: { type: 'file', 'aria-label': 'Cargo manifest' } }

export const WithLabel: Story = {
  render: (args) => (
    <div className="grid gap-2">
      <Label htmlFor="imo">IMO number</Label>
      <Input {...args} id="imo" placeholder="9074729" />
    </div>
  ),
}
