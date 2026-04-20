import Link from "next/link"
import { redirect } from "next/navigation"
import { auth } from "@/lib/auth"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default async function DashboardSettingsPage() {
  const session = await auth()

  if (!session?.user) {
    redirect("/auth/login")
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
        <p className="text-muted-foreground">Account and platform preferences</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Verification</CardTitle>
          <CardDescription>Review and manage your account verification status.</CardDescription>
        </CardHeader>
        <CardContent>
          <Link href="/dashboard/settings/verification" className="text-primary hover:underline">
            Open verification settings
          </Link>
        </CardContent>
      </Card>
    </div>
  )
}
