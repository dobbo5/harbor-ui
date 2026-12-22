import type { Meta, StoryObj } from '@storybook/react-vite'

import { Label } from './label'
import { Switch } from './switch'

const meta = {
  title: 'Components/Switch',
  tags: ['atom'],
  component: Switch,
  args: { 'aria-label': 'Tide alerts' },
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'default'] } },
} satisfies Meta<typeof Switch>

export default meta
type Story = StoryObj<typeof meta>

export const Off: Story = { tags: ['state'] }
export const On: Story = { tags: ['state'], args: { defaultChecked: true } }
export const Small: Story = { tags: ['variant'], args: { size: 'sm', defaultChecked: true } }
export const Disabled: Story = { tags: ['state'], args: { disabled: true } }
export const DisabledOn: Story = { tags: ['state'], args: { disabled: true, defaultChecked: true } }

export const Invalid: Story = { tags: ['state'], args: { 'aria-invalid': true } }

export const WithLabel: Story = {
  render: (args) => (
    <Label>
      <Switch {...args} aria-label={undefined} /> Send tide alerts
    </Label>
  ),
}
