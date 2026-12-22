import type { Meta, StoryObj } from '@storybook/react-vite'

import { Label } from './label'
import { RadioGroup, RadioGroupItem } from './radio-group'

const options = [
  ['standard', 'Standard handling'],
  ['refrigerated', 'Refrigerated cargo'],
  ['hazardous', 'Hazardous cargo'],
] as const

const meta = {
  title: 'Components/RadioGroup',
  tags: ['organism'],
  component: RadioGroup,
  args: { defaultValue: 'standard', 'aria-label': 'Cargo handling' },
  render: (args) => (
    <RadioGroup {...args} className="w-64">
      {options.map(([value, label]) => (
        <Label key={value}>
          <RadioGroupItem value={value} /> {label}
        </Label>
      ))}
    </RadioGroup>
  ),
} satisfies Meta<typeof RadioGroup>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { tags: ['state'] }
export const NoSelection: Story = { tags: ['state'], args: { defaultValue: undefined } }
export const Disabled: Story = { tags: ['state'], args: { disabled: true } }
export const Invalid: Story = {
  tags: ['state'],
  render: (args) => (
    <RadioGroup {...args} className="w-64">
      {options.map(([value, label]) => (
        <Label key={value}>
          <RadioGroupItem value={value} aria-invalid /> {label}
        </Label>
      ))}
    </RadioGroup>
  ),
}
