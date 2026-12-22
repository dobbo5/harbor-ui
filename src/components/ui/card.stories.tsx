import type { Meta, StoryObj } from '@storybook/react-vite'

import { Button } from './button'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from './card'

const meta = {
  title: 'Components/Card',
  tags: ['organism'],
  component: Card,
  args: { size: 'default' },
  argTypes: { size: { control: 'inline-radio', options: ['default', 'sm'] } },
  render: (args) => (
    <Card {...args} className="w-80">
      <CardHeader>
        <CardTitle>Northern Gannet</CardTitle>
        <CardDescription>Container ship, 182 m</CardDescription>
      </CardHeader>
      <CardContent>Expected at North quay 2 on Thursday morning.</CardContent>
    </Card>
  ),
} satisfies Meta<typeof Card>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { tags: ['variant'] }
export const Small: Story = { tags: ['variant'], args: { size: 'sm' } }

export const WithActionAndFooter: Story = {
  render: (args) => (
    <Card {...args} className="w-80">
      <CardHeader>
        <CardTitle>Berth request</CardTitle>
        <CardDescription>Submitted today</CardDescription>
        <CardAction>
          <Button variant="link" size="sm">Edit</Button>
        </CardAction>
      </CardHeader>
      <CardContent>Two nights, shore power required.</CardContent>
      <CardFooter className="justify-end gap-2">
        <Button variant="outline">Decline</Button>
        <Button>Approve</Button>
      </CardFooter>
    </Card>
  ),
}
