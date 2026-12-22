import type { Meta, StoryObj } from '@storybook/react-vite'

import { Checkbox } from './checkbox'
import { Label } from './label'

const meta = {
  title: 'Components/Checkbox',
  tags: ['atom'],
  component: Checkbox,
  args: { 'aria-label': 'Customs cleared' },
} satisfies Meta<typeof Checkbox>

export default meta
type Story = StoryObj<typeof meta>

export const Unchecked: Story = { tags: ['state'] }
export const Checked: Story = { tags: ['state'], args: { defaultChecked: true } }
export const Disabled: Story = { tags: ['state'], args: { disabled: true } }
export const DisabledChecked: Story = { tags: ['state'], args: { disabled: true, defaultChecked: true } }
export const Invalid: Story = { tags: ['state'], args: { 'aria-invalid': true } }

export const WithLabel: Story = {
  render: (args) => (
    <Label>
      <Checkbox {...args} aria-label={undefined} /> Customs cleared
    </Label>
  ),
}
