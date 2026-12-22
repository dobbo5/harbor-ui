import type { Meta, StoryObj } from '@storybook/react-vite'

import { Tabs, TabsContent, TabsList, TabsTrigger } from './tabs'

type Args = { variant?: 'default' | 'line'; orientation?: 'horizontal' | 'vertical' }

function PortTabs({ variant, orientation }: Args) {
  return (
    <Tabs defaultValue="arrivals" orientation={orientation} className="w-96">
      <TabsList variant={variant}>
        <TabsTrigger value="arrivals">Arrivals</TabsTrigger>
        <TabsTrigger value="departures">Departures</TabsTrigger>
        <TabsTrigger value="archive" disabled>Archive</TabsTrigger>
      </TabsList>
      <TabsContent value="arrivals">Four vessels due today.</TabsContent>
      <TabsContent value="departures">Two vessels leave on the next tide.</TabsContent>
    </Tabs>
  )
}

const meta = {
  title: 'Components/Tabs',
  tags: ['organism'],
  component: PortTabs,
  args: { variant: 'default', orientation: 'horizontal' },
  argTypes: {
    variant: { control: 'inline-radio', options: ['default', 'line'] },
    orientation: { control: 'inline-radio', options: ['horizontal', 'vertical'] },
  },
} satisfies Meta<typeof PortTabs>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = { tags: ['variant'] }
export const Line: Story = { tags: ['variant'], args: { variant: 'line' } }
export const Vertical: Story = { tags: ['variant'], args: { orientation: 'vertical' } }
