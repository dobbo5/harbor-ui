import type { Meta, StoryObj } from '@storybook/react-vite'

import { Textarea } from './textarea'

const meta = {
  title: 'Components/Textarea',
  tags: ['atom'],
  component: Textarea,
  args: { placeholder: 'Notes for the harbour master', 'aria-label': 'Notes' },
  decorators: [(Story) => <div className="w-80"><Story /></div>],
} satisfies Meta<typeof Textarea>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { tags: ['state'] }
export const Filled: Story = { tags: ['state'], args: { defaultValue: 'Arriving on the evening tide.\nPilot requested.' } }
export const Disabled: Story = { tags: ['state'], args: { disabled: true } }
export const Invalid: Story = { tags: ['state'], args: { 'aria-invalid': true } }
