import { redirect } from "next/navigation"
import { auth } from "@/lib/auth"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default async function ReviewsPage() {
  const session = await auth()
  if (!session?.user) {
    redirect("/auth/login")
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Reviews</h1>
        <p className="text-muted-foreground">Feedback from completed shipments will show here.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>No reviews yet</CardTitle>
          <CardDescription>
            Your completed jobs and ratings will appear once activity starts.
          </CardDescription>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">
          This page is present for dashboard navigation.
        </CardContent>
      </Card>
    </div>
  )
}
