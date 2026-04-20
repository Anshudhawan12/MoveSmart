import { redirect } from 'next/navigation'
import { auth } from '@/lib/auth'
import { VerificationsList } from '@/components/admin/verifications-list'
import { getPendingVerifications } from '@/lib/actions/admin'

export default async function VerificationsPage() {
  const session = await auth()

  if (!session?.user) {
    redirect('/auth/login')
  }

  if (session.user.role !== 'admin') {
    redirect('/dashboard')
  }

  const result = await getPendingVerifications()
  const data = result.data || { users: [], total: 0 }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">User Verifications</h1>
        <p className="text-muted-foreground">
          Review and approve carrier verification requests
        </p>
      </div>

      <VerificationsList
        initialUsers={data.users}
        totalCount={data.total}
      />
    </div>
  )
}
