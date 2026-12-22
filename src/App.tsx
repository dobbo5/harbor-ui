import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

function App() {
  return (
    <main className="flex min-h-svh items-center justify-center p-6">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Harbor UI</CardTitle>
          <CardDescription>Run Storybook to browse the components.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3">
          <Label htmlFor="vessel">Vessel name</Label>
          <Input id="vessel" placeholder="Northern Gannet" />
          <Button>Register arrival</Button>
        </CardContent>
      </Card>
    </main>
  )
}

export default App
