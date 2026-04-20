import { redirect } from "next/navigation"
import { auth } from "@/lib/auth"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default async function AdminShipmentsPage() {
  const session = await auth()
  if (!session?.user) {
    redirect("/auth/login")
  }
  if (session.user.role !== "admin") {
    redirect("/dashboard")
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Shipments</h1>
        <p className="text-muted-foreground">Platform-wide shipment oversight.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>No admin shipment view yet</CardTitle>
          <CardDescription>
            Add management controls here when the admin workflow is ready.
          </CardDescription>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          This route was added to satisfy dashboard links.
        </CardContent>
      </Card>
    </div>
  )
}
