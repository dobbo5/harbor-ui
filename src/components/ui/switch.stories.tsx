import type { Meta, StoryObj } from '@storybook/react-vite'

import { Label } from './label'
import { Switch } from './switch'

const meta = {
  title: 'Components/Switch',
  component: Switch,
  args: { 'aria-label': 'Tide alerts' },
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'default'] } },
} satisfies Meta<typeof Switch>

export default meta
type Story = StoryObj<typeof meta>

export const Off: Story = {}
export const On: Story = { args: { defaultChecked: true } }
export const Small: Story = { args: { size: 'sm', defaultChecked: true } }
export const Disabled: Story = { args: { disabled: true } }
export const DisabledOn: Story = { args: { disabled: true, defaultChecked: true } }

export const WithLabel: Story = {
  render: (args) => (
    <Label>
      <Switch {...args} aria-label={undefined} /> Send tide alerts
    </Label>
  ),
}
