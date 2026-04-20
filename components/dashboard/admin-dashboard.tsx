"use client"

import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  Users, 
  Shield, 
  Package, 
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  XCircle,
  Clock,
  DollarSign,
  TrendingUp
} from "lucide-react"
import type { UserRole, VerificationStatus } from "@/lib/db/models/user"

interface AdminDashboardProps {
  user: {
    id: string
    name: string
    role: UserRole
    verificationStatus: VerificationStatus
  }
}

export function AdminDashboard({ user }: AdminDashboardProps) {
  // Mock data - will be replaced with real data
  const stats = {
    pendingVerifications: 12,
    totalUsers: 2456,
    activeShipments: 89,
    openDisputes: 3,
    monthlyRevenue: 45600,
    shipmentGrowth: 15,
  }

  const pendingVerifications = [
    {
      id: "1",
      name: "John Smith",
      role: "carrier",
      submittedAt: "2 hours ago",
      documents: ["License", "Insurance", "Registration"],
    },
    {
      id: "2",
      name: "ABC Logistics LLC",
      role: "carrier",
      submittedAt: "5 hours ago",
      documents: ["License", "Insurance", "DOT Number"],
    },
    {
      id: "3",
      name: "Jane Doe",
      role: "shipper",
      submittedAt: "1 day ago",
      documents: ["Government ID", "Business Registration"],
    },
  ]

  const recentDisputes = [
    {
      id: "1",
      shipment: "Furniture Set",
      type: "Damage Claim",
      amount: "$350",
      status: "investigating",
      createdAt: "1 day ago",
    },
    {
      id: "2",
      shipment: "Vehicle Transport",
      type: "Late Delivery",
      amount: "$200",
      status: "pending",
      createdAt: "2 days ago",
    },
  ]

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Admin Dashboard
        </h1>
        <p className="text-muted-foreground">
          Platform overview and management tools
        </p>
      </div>

      {/* Alert Banner for Pending Items */}
      {(stats.pendingVerifications > 0 || stats.openDisputes > 0) && (
        <Card className="border-amber-500/50 bg-amber-500/5">
          <CardContent className="flex items-center gap-4 p-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-amber-500/10">
              <AlertTriangle className="h-5 w-5 text-amber-500" />
            </div>
            <div className="flex-1">
              <h3 className="font-medium">Items Requiring Attention</h3>
              <p className="text-sm text-muted-foreground">
                {stats.pendingVerifications} pending verifications, {stats.openDisputes} open disputes
              </p>
            </div>
            <Button asChild variant="outline">
              <Link href="/dashboard/admin/verifications">
                Review
              </Link>
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Pending Verifications
            </CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.pendingVerifications}</div>
            <Link href="/dashboard/admin/verifications" className="text-xs text-primary hover:underline">
              Review now
            </Link>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Total Users
            </CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalUsers.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              All time
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Active Shipments
            </CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.activeShipments}</div>
            <p className="text-xs text-muted-foreground">
              In progress
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Open Disputes
            </CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.openDisputes}</div>
            <Link href="/dashboard/admin/disputes" className="text-xs text-primary hover:underline">
              View disputes
            </Link>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Monthly Revenue
            </CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${stats.monthlyRevenue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              Platform fees
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">
              Growth
            </CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+{stats.shipmentGrowth}%</div>
            <p className="text-xs text-muted-foreground">
              vs last month
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Pending Verifications */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Pending Verifications</CardTitle>
              <CardDescription>Users awaiting approval</CardDescription>
            </div>
            <Button asChild variant="ghost" size="sm">
              <Link href="/dashboard/admin/verifications">
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {pendingVerifications.map((user) => (
                <div
                  key={user.id}
                  className="flex items-center justify-between rounded-lg border border-border p-4"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h4 className="font-medium">{user.name}</h4>
                      <Badge variant="secondary" className="capitalize">
                        {user.role}
                      </Badge>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {user.documents.map((doc) => (
                        <Badge key={doc} variant="outline" className="text-xs">
                          {doc}
                        </Badge>
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground">
                      Submitted {user.submittedAt}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <Button size="sm" variant="outline">
                      <XCircle className="mr-1 h-3 w-3" />
                      Reject
                    </Button>
                    <Button size="sm">
                      <CheckCircle2 className="mr-1 h-3 w-3" />
                      Approve
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Disputes */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Recent Disputes</CardTitle>
              <CardDescription>Issues requiring resolution</CardDescription>
            </div>
            <Button asChild variant="ghost" size="sm">
              <Link href="/dashboard/admin/disputes">
                View All
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            {recentDisputes.length > 0 ? (
              <div className="space-y-4">
                {recentDisputes.map((dispute) => (
                  <div
                    key={dispute.id}
                    className="rounded-lg border border-border p-4"
                  >
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium">{dispute.shipment}</h4>
                      {dispute.status === "pending" ? (
                        <Badge variant="secondary">
                          <Clock className="mr-1 h-3 w-3" />
                          Pending
                        </Badge>
                      ) : (
                        <Badge className="bg-blue-500/10 text-blue-600">
                          Investigating
                        </Badge>
                      )}
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <div>
                        <span className="text-sm text-muted-foreground">Type: </span>
                        <span className="text-sm font-medium">{dispute.type}</span>
                      </div>
                      <div>
                        <span className="text-sm text-muted-foreground">Amount: </span>
                        <span className="text-sm font-medium">{dispute.amount}</span>
                      </div>
                    </div>
                    <p className="mt-2 text-sm text-muted-foreground">
                      Filed {dispute.createdAt}
                    </p>
                    <Button asChild size="sm" variant="outline" className="mt-3">
                      <Link href={`/dashboard/admin/disputes/${dispute.id}`}>
                        Review Dispute
                      </Link>
                    </Button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-8 text-center">
                <CheckCircle2 className="mb-4 h-12 w-12 text-green-500" />
                <h3 className="font-medium">No open disputes</h3>
                <p className="text-sm text-muted-foreground">
                  All disputes have been resolved
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Common administrative tasks</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-4">
            <Button asChild variant="outline" className="h-auto flex-col gap-2 p-4">
              <Link href="/dashboard/admin/verifications">
                <Shield className="h-6 w-6" />
                <span>Review Verifications</span>
              </Link>
            </Button>
            <Button asChild variant="outline" className="h-auto flex-col gap-2 p-4">
              <Link href="/dashboard/admin/users">
                <Users className="h-6 w-6" />
                <span>Manage Users</span>
              </Link>
            </Button>
            <Button asChild variant="outline" className="h-auto flex-col gap-2 p-4">
              <Link href="/dashboard/admin/shipments">
                <Package className="h-6 w-6" />
                <span>View Shipments</span>
              </Link>
            </Button>
            <Button asChild variant="outline" className="h-auto flex-col gap-2 p-4">
              <Link href="/dashboard/admin/disputes">
                <AlertTriangle className="h-6 w-6" />
                <span>Handle Disputes</span>
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
