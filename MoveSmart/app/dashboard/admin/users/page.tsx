import { redirect } from 'next/navigation'
import { auth } from '@/lib/auth'
import { UsersTable } from '@/components/admin/users-table'
import { getUsers } from '@/lib/actions/admin'

interface PageProps {
  searchParams: Promise<{
    role?: string
    status?: string
    search?: string
    page?: string
  }>
}

export default async function UsersPage({ searchParams }: PageProps) {
  const session = await auth()
  const params = await searchParams

  if (!session?.user) {
    redirect('/auth/login')
  }

  if (session.user.role !== 'admin') {
    redirect('/dashboard')
  }

  const page = parseInt(params.page || '1')
  const limit = 20
  const offset = (page - 1) * limit

  const result = await getUsers({
    role: params.role,
    status: params.status,
    search: params.search,
    limit,
    offset,
  })

  const data = result.data || { users: [], total: 0 }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">User Management</h1>
        <p className="text-muted-foreground">
          View and manage all platform users
        </p>
      </div>

      <UsersTable
        users={data.users}
        totalCount={data.total}
        currentPage={page}
        pageSize={limit}
        filters={{
          role: params.role,
          status: params.status,
          search: params.search,
        }}
      />
    </div>
  )
}
