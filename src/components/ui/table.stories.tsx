import type { Meta, StoryObj } from '@storybook/react-vite'

import { Badge } from './badge'
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from './table'

const rows = [
  { vessel: 'Northern Gannet', berth: 'North quay 2', status: 'Docked', tonnage: 18400 },
  { vessel: 'Sea Lavender', berth: 'South pier 1', status: 'Scheduled', tonnage: 7200 },
  { vessel: 'Grey Heron', berth: 'North quay 1', status: 'Delayed', tonnage: 11050 },
]

type Args = { selected?: boolean; footer?: boolean; empty?: boolean }

function ArrivalsTable({ selected, footer, empty }: Args) {
  return (
    <div className="w-xl">
      <Table>
        <TableCaption>Arrivals this week</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Vessel</TableHead>
            <TableHead>Berth</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Tonnage</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {empty ? (
            <TableRow>
              <TableCell colSpan={4} className="h-24 text-center text-muted-foreground">
                No arrivals planned.
              </TableCell>
            </TableRow>
          ) : (
            rows.map((row, index) => (
              <TableRow key={row.vessel} data-state={selected && index === 1 ? 'selected' : undefined}>
                <TableCell className="font-medium">{row.vessel}</TableCell>
                <TableCell>{row.berth}</TableCell>
                <TableCell>
                  <Badge variant={row.status === 'Delayed' ? 'destructive' : 'secondary'}>
                    {row.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">{row.tonnage.toLocaleString('en')}</TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
        {footer && !empty && (
          <TableFooter>
            <TableRow>
              <TableCell colSpan={3}>Total</TableCell>
              <TableCell className="text-right">
                {rows.reduce((sum, row) => sum + row.tonnage, 0).toLocaleString('en')}
              </TableCell>
            </TableRow>
          </TableFooter>
        )}
      </Table>
    </div>
  )
}

const meta = {
  title: 'Components/Table',
  tags: ['organism'],
  component: ArrivalsTable,
} satisfies Meta<typeof ArrivalsTable>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}
export const WithFooter: Story = { args: { footer: true } }
export const SelectedRow: Story = { tags: ['state'], args: { selected: true } }
export const Empty: Story = { tags: ['state'], args: { empty: true } }
