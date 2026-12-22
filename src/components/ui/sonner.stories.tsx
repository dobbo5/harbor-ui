import type { Meta, StoryObj } from '@storybook/react-vite'
import { toast } from 'sonner'

import { Button } from './button'
import { Toaster } from './sonner'

const meta = {
  title: 'Components/Sonner',
  tags: ['organism'],
  component: Toaster,
  parameters: { docs: { story: { inline: false, iframeHeight: 240 } } },
  argTypes: {
    position: {
      control: 'select',
      options: ['top-left', 'top-center', 'top-right', 'bottom-left', 'bottom-center', 'bottom-right'],
    },
  },
} satisfies Meta<typeof Toaster>

export default meta
type Story = StoryObj<typeof meta>

function trigger(label: string, show: () => void): Story {
  return {
    render: (args, { globals }) => (
      <>
        <Button variant="outline" onClick={show}>{label}</Button>
        <Toaster {...args} theme={globals.theme === 'dark' ? 'dark' : 'light'} />
      </>
    ),
  }
}

export const Default: Story = {
  ...trigger('Show toast', () => toast('Booking saved')),
  tags: ['variant'],
}
export const Description = trigger('Show with description', () =>
  toast('Booking saved', { description: 'North quay 2, Thursday 08:00' }),
)
export const Success: Story = {
  ...trigger('Show success', () => toast.success('Vessel cleared')),
  tags: ['variant'],
}
export const Info: Story = {
  ...trigger('Show info', () => toast.info('High tide at 18:40')),
  tags: ['variant'],
}
export const Warning: Story = {
  ...trigger('Show warning', () => toast.warning('Wind rising')),
  tags: ['variant'],
}
export const Failure: Story = {
  ...trigger('Show error', () => toast.error('Upload failed')),
  tags: ['variant'],
}
export const Loading: Story = {
  ...trigger('Show loading', () => toast.loading('Sending manifest')),
  tags: ['state'],
}
export const WithAction = trigger('Show with action', () =>
  toast('Booking cancelled', { action: { label: 'Undo', onClick: () => toast('Booking restored') } }),
)
