import type { Meta, StoryObj } from '@storybook/react-vite'

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from './select'

const berths = [
  { value: 'north-1', label: 'North quay 1' },
  { value: 'north-2', label: 'North quay 2' },
  { value: 'south-1', label: 'South pier 1' },
]

type Args = {
  size?: 'sm' | 'default'
  disabled?: boolean
  invalid?: boolean
  defaultValue?: string
  defaultOpen?: boolean
}

function BerthSelect({ size, disabled, invalid, defaultValue, defaultOpen }: Args) {
  return (
    <Select items={berths} disabled={disabled} defaultValue={defaultValue} defaultOpen={defaultOpen}>
      <SelectTrigger size={size} className="w-56" aria-invalid={invalid} aria-label="Berth">
        <SelectValue placeholder="Choose a berth" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>North quay</SelectLabel>
          <SelectItem value="north-1">North quay 1</SelectItem>
          <SelectItem value="north-2">North quay 2</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectLabel>South pier</SelectLabel>
          <SelectItem value="south-1">South pier 1</SelectItem>
          <SelectItem value="south-2" disabled>
            South pier 2 (closed)
          </SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}

const meta = {
  title: 'Components/Select',
  tags: ['organism'],
  component: BerthSelect,
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'default'] } },
  args: { size: 'default' },
} satisfies Meta<typeof BerthSelect>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { tags: ['variant'] }
export const Small: Story = { tags: ['variant'], args: { size: 'sm' } }
export const Selected: Story = { tags: ['state'], args: { defaultValue: 'north-2' } }
export const Disabled: Story = { tags: ['state'], args: { disabled: true } }
export const Invalid: Story = { tags: ['state'], args: { invalid: true } }
export const Open: Story = {
  tags: ['state'],
  args: { defaultOpen: true },
  parameters: { docs: { story: { inline: false, iframeHeight: 320 } } },
}
