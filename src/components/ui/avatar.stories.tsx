import type { Meta, StoryObj } from '@storybook/react-vite'

import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from './avatar'

const picture = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><rect width="40" height="40" fill="#005b85"/><circle cx="20" cy="15" r="7" fill="#fff"/><path d="M6 40c2-18 26-18 28 0z" fill="#fff"/></svg>',
)}`

const meta = {
  title: 'Components/Avatar',
  tags: ['atom'],
  component: Avatar,
  args: { size: 'default' },
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'default', 'lg'] } },
  render: (args) => (
    <Avatar {...args}>
      <AvatarImage src={picture} alt="Crew member" />
      <AvatarFallback>CM</AvatarFallback>
    </Avatar>
  ),
} satisfies Meta<typeof Avatar>

export default meta
type Story = StoryObj<typeof meta>

export const Image: Story = { tags: ['variant'] }
export const Small: Story = { tags: ['variant'], args: { size: 'sm' } }
export const Large: Story = { tags: ['variant'], args: { size: 'lg' } }

export const Fallback: Story = {
  tags: ['state'],
  render: (args) => (
    <Avatar {...args}>
      <AvatarFallback>HM</AvatarFallback>
    </Avatar>
  ),
}

export const WithBadge: Story = {
  tags: ['state'],
  render: (args) => (
    <Avatar {...args}>
      <AvatarFallback>HM</AvatarFallback>
      <AvatarBadge />
    </Avatar>
  ),
}

export const Group: Story = {
  render: (args) => (
    <AvatarGroup>
      {['AB', 'CD', 'EF'].map((initials) => (
        <Avatar {...args} key={initials}>
          <AvatarFallback>{initials}</AvatarFallback>
        </Avatar>
      ))}
      <AvatarGroupCount>+4</AvatarGroupCount>
    </AvatarGroup>
  ),
}
