import type { Meta, StoryObj } from '@storybook/react-vite'
import { toast } from 'sonner'

import { Button } from './button'
import { Toaster } from './sonner'

const meta = {
  title: 'Components/Sonner',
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

export const Default = trigger('Show toast', () => toast('Booking saved'))
export const Description = trigger('Show with description', () =>
  toast('Booking saved', { description: 'North quay 2, Thursday 08:00' }),
)
export const Success = trigger('Show success', () => toast.success('Vessel cleared'))
export const Info = trigger('Show info', () => toast.info('High tide at 18:40'))
export const Warning = trigger('Show warning', () => toast.warning('Wind rising'))
export const Failure = trigger('Show error', () => toast.error('Upload failed'))
export const Loading = trigger('Show loading', () => toast.loading('Sending manifest'))
export const WithAction = trigger('Show with action', () =>
  toast('Booking cancelled', { action: { label: 'Undo', onClick: () => toast('Booking restored') } }),
)
