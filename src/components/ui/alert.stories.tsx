import type { Meta, StoryObj } from '@storybook/react-vite'
import { InfoIcon, TriangleAlertIcon } from 'lucide-react'

import { Alert, AlertAction, AlertDescription, AlertTitle } from './alert'
import { Button } from './button'

const meta = {
  title: 'Components/Alert',
  tags: ['organism'],
  component: Alert,
  argTypes: { variant: { control: 'inline-radio', options: ['default', 'destructive'] } },
  args: { variant: 'default' },
  render: (args) => (
    <Alert {...args} className="w-96">
      <InfoIcon />
      <AlertTitle>High tide at 18:40</AlertTitle>
      <AlertDescription>Deep-draught vessels can enter until 20:10.</AlertDescription>
    </Alert>
  ),
} satisfies Meta<typeof Alert>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { tags: ['variant'] }

export const Destructive: Story = {
  tags: ['variant'],
  args: { variant: 'destructive' },
  render: (args) => (
    <Alert {...args} className="w-96">
      <TriangleAlertIcon />
      <AlertTitle>Storm warning</AlertTitle>
      <AlertDescription>The outer basin is closed to all traffic.</AlertDescription>
    </Alert>
  ),
}

export const TitleOnly: Story = {
  render: (args) => (
    <Alert {...args} className="w-96">
      <AlertTitle>Pilot service resumes at 06:00.</AlertTitle>
    </Alert>
  ),
}

export const WithAction: Story = {
  render: (args) => (
    <Alert {...args} className="w-96">
      <AlertTitle>Manifest missing</AlertTitle>
      <AlertDescription>Upload it before arrival.</AlertDescription>
      <AlertAction>
        <Button size="xs" variant="outline">Upload</Button>
      </AlertAction>
    </Alert>
  ),
}
