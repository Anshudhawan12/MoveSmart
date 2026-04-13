import { redirect } from "next/navigation"
import { auth } from "@/lib/auth"
import AdminDisputesPage from "@/components/admin/disputes-page"

export default async function Page() {
  const session = await auth()

  if (!session?.user) {
    redirect("/auth/login")
  }

  if (session.user.role !== "admin") {
    redirect("/dashboard")
  }

  return <AdminDisputesPage />
}
