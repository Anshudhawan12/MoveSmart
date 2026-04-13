import { auth } from "@/lib/auth"
import { redirect } from "next/navigation"
import { getShipments } from "@/lib/actions/shipments"
import { ShipperDashboard } from "@/components/dashboard/shipper-dashboard"
import { CarrierDashboard } from "@/components/dashboard/carrier-dashboard"
import { AdminDashboard } from "@/components/dashboard/admin-dashboard"

export const metadata = {
  title: "Dashboard",
}

export default async function DashboardPage() {
  const session = await auth()
  
  if (!session?.user) {
    redirect("/auth/login")
  }

  const { role } = session.user

  // Fetch actual shipments data for stats
  let serializedShipments: any[] = []

  if (role === "shipper" || role === "admin") {
    const result = await getShipments({
      shipperId: session.user.id,
      limit: 100,
    })
    if (result.success && result.shipments) {
      // Serialize Mongoose documents to plain objects
      serializedShipments = result.shipments.map((shipment: any) => ({
        _id: shipment._id?.toString?.() || shipment._id,
        title: shipment.title || "",
        pickup: {
          city: shipment.pickup?.city || "",
          state: shipment.pickup?.state || "",
        },
        delivery: {
          city: shipment.delivery?.city || "",
          state: shipment.delivery?.state || "",
        },
        status: shipment.status || "draft",
        listingType: shipment.listingType || "auction",
      }))
    }
  }

  if (role === "admin") {
    return <AdminDashboard user={session.user} />
  }

  if (role === "carrier") {
    return <CarrierDashboard user={session.user} />
  }

  return <ShipperDashboard user={session.user} shipments={serializedShipments} />
}
