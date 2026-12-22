import type { Meta, StoryObj } from '@storybook/react-vite'

import { Button } from './button'
import { Tooltip, TooltipContent, TooltipTrigger } from './tooltip'

type Args = { side?: 'top' | 'right' | 'bottom' | 'left'; defaultOpen?: boolean }

function TideTooltip({ side, defaultOpen }: Args) {
  return (
    <div className="p-16">
      <Tooltip defaultOpen={defaultOpen}>
        <TooltipTrigger render={<Button variant="outline" />}>Tide</TooltipTrigger>
        <TooltipContent side={side}>High tide at 18:40</TooltipContent>
      </Tooltip>
    </div>
  )
}

const meta = {
  title: 'Components/Tooltip',
  tags: ['atom'],
  component: TideTooltip,
  args: { side: 'top' },
  argTypes: { side: { control: 'inline-radio', options: ['top', 'right', 'bottom', 'left'] } },
} satisfies Meta<typeof TideTooltip>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const Top: Story = { tags: ['state'], args: { defaultOpen: true } }
export const Right: Story = { tags: ['variant'], args: { side: 'right', defaultOpen: true } }
export const Bottom: Story = { tags: ['variant'], args: { side: 'bottom', defaultOpen: true } }
export const Left: Story = { tags: ['variant'], args: { side: 'left', defaultOpen: true } }
