"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  Truck,
  Package,
  LayoutDashboard,
  PlusCircle,
  Search,
  MessageSquare,
  Star,
  Settings,
  LogOut,
  ChevronUp,
  Route,
  Clock,
  DollarSign,
  Users,
  Shield,
  FileText,
  HelpCircle,
  Bell,
} from "lucide-react"
import { logoutUser } from "@/lib/actions/auth"
import type { UserRole, VerificationStatus } from "@/lib/db/models/user"

interface DashboardSidebarProps {
  user: {
    id: string
    name: string
    email: string
    image?: string
    role: UserRole
    verificationStatus: VerificationStatus
  }
}

const shipperNavItems = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "My Shipments",
    href: "/dashboard/shipments",
    icon: Package,
  },
  {
    title: "Create Shipment",
    href: "/dashboard/shipments/new",
    icon: PlusCircle,
  },
  {
    title: "Messages",
    href: "/dashboard/messages",
    icon: MessageSquare,
  },
  {
    title: "Reviews",
    href: "/dashboard/reviews",
    icon: Star,
  },
]

const carrierNavItems = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Find Loads",
    href: "/dashboard/loads",
    icon: Search,
  },
  {
    title: "Route Search",
    href: "/dashboard/loads/route",
    icon: Route,
  },
  {
    title: "Instant Pickups",
    href: "/dashboard/loads/instant",
    icon: Clock,
  },
  {
    title: "My Bids",
    href: "/dashboard/bids",
    icon: DollarSign,
  },
  {
    title: "My Jobs",
    href: "/dashboard/jobs",
    icon: Truck,
  },
  {
    title: "Messages",
    href: "/dashboard/messages",
    icon: MessageSquare,
  },
  {
    title: "Reviews",
    href: "/dashboard/reviews",
    icon: Star,
  },
]

const adminNavItems = [
  {
    title: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Verifications",
    href: "/dashboard/admin/verifications",
    icon: Shield,
  },
  {
    title: "Users",
    href: "/dashboard/admin/users",
    icon: Users,
  },
  {
    title: "Shipments",
    href: "/dashboard/admin/shipments",
    icon: Package,
  },
  {
    title: "Disputes",
    href: "/dashboard/admin/disputes",
    icon: FileText,
  },
  {
    title: "Messages",
    href: "/dashboard/messages",
    icon: MessageSquare,
  },
]

export function DashboardSidebar({ user }: DashboardSidebarProps) {
  const pathname = usePathname()
  
  const navItems = user.role === "admin" 
    ? adminNavItems 
    : user.role === "carrier" 
      ? carrierNavItems 
      : shipperNavItems

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2)
  }

  return (
    <Sidebar>
      <SidebarHeader className="border-b border-sidebar-border">
        <Link href="/dashboard" className="flex items-center gap-2 px-2 py-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
            <Truck className="h-4 w-4 text-primary-foreground" />
          </div>
          <span className="text-lg font-bold">MoveSmart</span>
        </Link>
      </SidebarHeader>
      
      <SidebarContent>
        {/* Verification Status */}
        {user.verificationStatus === "pending" && (
          <div className="mx-3 mt-3 rounded-lg bg-warning/10 p-3">
            <div className="flex items-start gap-2">
              <Shield className="mt-0.5 h-4 w-4 text-warning" />
              <div>
                <p className="text-sm font-medium text-warning">Verification Pending</p>
                <p className="text-xs text-muted-foreground">
                  Complete your profile to unlock all features
                </p>
              </div>
            </div>
          </div>
        )}
        
        <SidebarGroup>
          <SidebarGroupLabel>
            {user.role === "admin" ? "Admin" : user.role === "carrier" ? "Carrier" : "Shipper"}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navItems.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton
                    asChild
                    isActive={pathname === item.href}
                  >
                    <Link href={item.href}>
                      <item.icon className="h-4 w-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Support</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <SidebarMenuButton asChild>
                  <Link href="/help">
                    <HelpCircle className="h-4 w-4" />
                    <span>Help Center</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border">
        <SidebarMenu>
          <SidebarMenuItem>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuButton className="h-auto py-2">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={user.image} alt={user.name} />
                    <AvatarFallback>{getInitials(user.name)}</AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col items-start">
                    <span className="text-sm font-medium">{user.name}</span>
                    <span className="text-xs text-muted-foreground">{user.email}</span>
                  </div>
                  <ChevronUp className="ml-auto h-4 w-4" />
                </SidebarMenuButton>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                side="top"
                className="w-[--radix-popper-anchor-width]"
              >
                <DropdownMenuItem asChild>
                  <Link href="/dashboard/settings">
                    <Settings className="mr-2 h-4 w-4" />
                    Settings
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/dashboard/notifications">
                    <Bell className="mr-2 h-4 w-4" />
                    Notifications
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                  <form action={logoutUser} className="w-full">
                    <button type="submit" className="flex w-full items-center">
                      <LogOut className="mr-2 h-4 w-4" />
                      Log out
                    </button>
                  </form>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}
