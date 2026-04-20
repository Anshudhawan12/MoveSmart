import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export const metadata = {
  title: "Help Center",
}

export default function HelpPage() {
  return (
    <div className="container py-12 space-y-8">
      <section className="space-y-4">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Help</p>
        <h1 className="text-4xl font-bold tracking-tight">Help Center</h1>
        <p className="max-w-2xl text-muted-foreground">
          Find answers, account guidance, and support entry points for common MoveSmart tasks.
        </p>
        <Button asChild>
          <Link href="/dashboard">Go to dashboard</Link>
        </Button>
      </section>

      <div className="grid gap-4 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Account access</CardTitle>
            <CardDescription>Login, registration, and verification issues.</CardDescription>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground">
            Use the auth screens to create an account or recover access.
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Shipments</CardTitle>
            <CardDescription>Posting, editing, and tracking freight.</CardDescription>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Support</CardTitle>
            <CardDescription>Contact the team when you need manual help.</CardDescription>
          </CardHeader>
        </Card>
      </div>
    </div>
  )
}
