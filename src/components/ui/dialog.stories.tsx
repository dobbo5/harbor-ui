import type { Meta, StoryObj } from '@storybook/react-vite'

import { Button } from './button'
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './dialog'

type Args = { defaultOpen?: boolean; showCloseButton?: boolean }

function CancelBookingDialog({ defaultOpen, showCloseButton }: Args) {
  return (
    <Dialog defaultOpen={defaultOpen}>
      <DialogTrigger render={<Button variant="outline" />}>Cancel booking</DialogTrigger>
      <DialogContent showCloseButton={showCloseButton}>
        <DialogHeader>
          <DialogTitle>Cancel this booking?</DialogTitle>
          <DialogDescription>The berth becomes available to other vessels.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button variant="outline" />}>Keep booking</DialogClose>
          <Button variant="destructive">Cancel booking</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

const meta = {
  title: 'Components/Dialog',
  tags: ['organism'],
  component: CancelBookingDialog,
  args: { showCloseButton: true },
} satisfies Meta<typeof CancelBookingDialog>

export default meta
type Story = StoryObj<typeof meta>

const open = { docs: { story: { inline: false, iframeHeight: 360 } } }

export const Closed: Story = { tags: ['state'] }
export const Open: Story = { tags: ['state'], args: { defaultOpen: true }, parameters: open }
export const WithoutCloseButton: Story = {
  args: { defaultOpen: true, showCloseButton: false },
  parameters: open,
}
