import { redirect } from "next/navigation"
import { auth } from "@/lib/auth"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default async function BidsPage() {
  const session = await auth()
  if (!session?.user) {
    redirect("/auth/login")
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">My Bids</h1>
        <p className="text-muted-foreground">Review bids you placed on active shipments.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>No bids yet</CardTitle>
          <CardDescription>
            Browse the load board and place your first bid.
          </CardDescription>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          This page is available so dashboard navigation remains functional.
        </CardContent>
      </Card>
    </div>
  )
}
