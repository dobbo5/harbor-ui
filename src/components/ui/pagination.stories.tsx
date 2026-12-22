import type { Meta, StoryObj } from '@storybook/react-vite'

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from './pagination'

type Args = { page: number; pages: number }

function Pager({ page, pages }: Args) {
  const shown = Array.from({ length: pages }, (_, i) => i + 1).filter(
    (n) => n === 1 || n === pages || Math.abs(n - page) <= 1,
  )
  return (
    <Pagination>
      <PaginationContent>
        <PaginationItem>
          <PaginationPrevious href="#" aria-disabled={page === 1} />
        </PaginationItem>
        {shown.flatMap((n, i) => [
          n - (shown[i - 1] ?? n) > 1 ? (
            <PaginationItem key={`gap-${n}`}>
              <PaginationEllipsis />
            </PaginationItem>
          ) : null,
          <PaginationItem key={n}>
            <PaginationLink href="#" isActive={n === page}>{n}</PaginationLink>
          </PaginationItem>,
        ])}
        <PaginationItem>
          <PaginationNext href="#" aria-disabled={page === pages} />
        </PaginationItem>
      </PaginationContent>
    </Pagination>
  )
}

const meta = {
  title: 'Components/Pagination',
  tags: ['organism'],
  component: Pager,
  args: { page: 2, pages: 3 },
} satisfies Meta<typeof Pager>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const FirstPage: Story = { tags: ['state'], args: { page: 1 } }
export const ManyPages: Story = { args: { page: 6, pages: 12 } }
