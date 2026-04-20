import { redirect } from "next/navigation"
import { auth } from "@/lib/auth"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default async function NotificationsPage() {
  const session = await auth()

  if (!session?.user) {
    redirect("/auth/login")
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Notifications</h1>
        <p className="text-muted-foreground">Alerts and activity updates will appear here.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>No notifications yet</CardTitle>
          <CardDescription>
            We’ll surface shipment, bid, and verification updates here.
          </CardDescription>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          This route exists so dashboard navigation no longer 404s.
        </CardContent>
      </Card>
    </div>
  )
}
