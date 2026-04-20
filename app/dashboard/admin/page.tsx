import { redirect } from 'next/navigation'
import { auth } from '@/lib/auth'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Users,
  Package,
  DollarSign,
  Shield,
  AlertTriangle,
  CheckCircle,
  TrendingUp,
  Clock,
} from 'lucide-react'
import { getAdminStats } from '@/lib/actions/admin'
import Link from 'next/link'

export default async function AdminDashboardPage() {
  const session = await auth()

  if (!session?.user) {
    redirect('/auth/login')
  }

  if (session.user.role !== 'admin') {
    redirect('/dashboard')
  }

  const statsResult = await getAdminStats()
  const stats = statsResult.data || {
    totalUsers: 0,
    pendingVerifications: 0,
    activeShipments: 0,
    completedShipments: 0,
    totalRevenue: 0,
    recentDisputes: 0,
  }

  const statCards = [
    {
      title: 'Total Users',
      value: stats.totalUsers,
      icon: Users,
      description: 'Registered users',
      href: '/dashboard/admin/users',
    },
    {
      title: 'Pending Verifications',
      value: stats.pendingVerifications,
      icon: Clock,
      description: 'Awaiting review',
      href: '/dashboard/admin/verifications',
      highlight: stats.pendingVerifications > 0,
    },
    {
      title: 'Active Shipments',
      value: stats.activeShipments,
      icon: Package,
      description: 'Currently in progress',
      href: '/dashboard/admin/shipments',
    },
    {
      title: 'Completed Shipments',
      value: stats.completedShipments,
      icon: CheckCircle,
      description: 'Successfully delivered',
      href: '/dashboard/admin/shipments?status=delivered',
    },
    {
      title: 'Platform Revenue',
      value: `$${stats.totalRevenue.toLocaleString()}`,
      icon: DollarSign,
      description: 'Total fees collected',
      href: '/dashboard/admin/payments',
    },
    {
      title: 'Active Disputes',
      value: stats.recentDisputes,
      icon: AlertTriangle,
      description: 'Requires attention',
      href: '/dashboard/admin/disputes',
      highlight: stats.recentDisputes > 0,
      variant: 'destructive' as const,
    },
  ]

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
        <p className="text-muted-foreground">
          Monitor and manage the FreightConnect platform
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {statCards.map((stat) => (
          <Link key={stat.title} href={stat.href}>
            <Card className="hover:shadow-md transition-shadow cursor-pointer">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium">
                  {stat.title}
                </CardTitle>
                <stat.icon className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold">{stat.value}</span>
                  {stat.highlight && (
                    <Badge variant={stat.variant || 'default'}>
                      Needs attention
                    </Badge>
                  )}
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  {stat.description}
                </p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              Quick Actions
            </CardTitle>
            <CardDescription>Common administrative tasks</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <Link
              href="/dashboard/admin/verifications"
              className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
            >
              <div className="flex items-center gap-3">
                <Clock className="h-5 w-5 text-primary" />
                <div>
                  <p className="font-medium">Review Verifications</p>
                  <p className="text-sm text-muted-foreground">
                    {stats.pendingVerifications} pending
                  </p>
                </div>
              </div>
              {stats.pendingVerifications > 0 && (
                <Badge>{stats.pendingVerifications}</Badge>
              )}
            </Link>
            <Link
              href="/dashboard/admin/disputes"
              className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
            >
              <div className="flex items-center gap-3">
                <AlertTriangle className="h-5 w-5 text-destructive" />
                <div>
                  <p className="font-medium">Resolve Disputes</p>
                  <p className="text-sm text-muted-foreground">
                    {stats.recentDisputes} active
                  </p>
                </div>
              </div>
              {stats.recentDisputes > 0 && (
                <Badge variant="destructive">{stats.recentDisputes}</Badge>
              )}
            </Link>
            <Link
              href="/dashboard/admin/users"
              className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
            >
              <div className="flex items-center gap-3">
                <Users className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="font-medium">Manage Users</p>
                  <p className="text-sm text-muted-foreground">
                    View and manage all users
                  </p>
                </div>
              </div>
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Platform Health
            </CardTitle>
            <CardDescription>System status and metrics</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm">System Status</span>
              <Badge variant="secondary" className="bg-success/10 text-success">
                Operational
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Completion Rate</span>
              <span className="font-medium">
                {stats.completedShipments + stats.activeShipments > 0
                  ? Math.round(
                      (stats.completedShipments /
                        (stats.completedShipments + stats.activeShipments)) *
                        100
                    )
                  : 0}
                %
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Avg. Platform Fee</span>
              <span className="font-medium">
                ${stats.completedShipments > 0
                  ? Math.round(stats.totalRevenue / stats.completedShipments)
                  : 0}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Dispute Rate</span>
              <span className="font-medium">
                {stats.completedShipments > 0
                  ? Math.round(
                      (stats.recentDisputes / stats.completedShipments) * 100
                    )
                  : 0}
                %
              </span>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
