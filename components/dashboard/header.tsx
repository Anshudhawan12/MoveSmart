"use client"

import { SidebarTrigger } from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Bell, Search } from "lucide-react"
import type { UserRole, VerificationStatus } from "@/lib/db/models/user"
import Link from "next/link"

interface DashboardHeaderProps {
  user: {
    id: string
    name: string
    email: string
    role: UserRole
    verificationStatus: VerificationStatus
  }
}

export function DashboardHeader({ user }: DashboardHeaderProps) {
  return (
    <header className="sticky top-0 z-40 flex h-14 shrink-0 items-center gap-2 border-b border-border bg-background px-4">
      <SidebarTrigger className="-ml-1" />
      <Separator orientation="vertical" className="mr-2 h-4" />
      
      {/* Quick Actions based on role */}
      <div className="flex flex-1 items-center gap-2">
        {user.role === "shipper" && user.verificationStatus === "approved" && (
          <Button asChild size="sm" className="hidden md:inline-flex">
            <Link href="/dashboard/shipments/new">
              Create Shipment
            </Link>
          </Button>
        )}
        {user.role === "carrier" && user.verificationStatus === "approved" && (
          <Button asChild size="sm" variant="outline" className="hidden md:inline-flex">
            <Link href="/dashboard/loads">
              <Search className="mr-2 h-4 w-4" />
              Find Loads
            </Link>
          </Button>
        )}
      </div>

      {/* Right side */}
      <div className="flex items-center gap-2">
        {/* Role Badge */}
        <Badge variant="outline" className="hidden capitalize md:inline-flex">
          {user.role}
        </Badge>

        {/* Notifications */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-4 w-4" />
              <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-primary" />
              <span className="sr-only">Notifications</span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80">
            <div className="flex items-center justify-between px-4 py-2">
              <span className="text-sm font-medium">Notifications</span>
              <Button variant="ghost" size="sm" className="text-xs">
                Mark all read
              </Button>
            </div>
            <Separator />
            <div className="p-4 text-center text-sm text-muted-foreground">
              No new notifications
            </div>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
