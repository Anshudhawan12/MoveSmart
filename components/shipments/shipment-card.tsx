"use client"

import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  MapPin,
  Calendar,
  DollarSign,
  ChevronRight,
  Truck,
} from "lucide-react"
import { format, formatDistanceToNow } from "date-fns"

interface Shipment {
  _id: string
  title: string
  pickup: { city: string; state: string }
  delivery: { city: string; state: string }
  pickupDate?: { earliest?: string | null; latest?: string | null }
  status: string
  listingType: string
  pricing?: { budget?: number; fixedPrice?: number }
  bidsCount?: number
  distance?: number
  createdAt: string
}

interface ShipmentCardProps {
  shipment: Shipment
}

function getStatusBadge(status: string) {
  switch (status) {
    case 'draft':
      return <Badge variant="secondary">Draft</Badge>
    case 'open':
      return <Badge className="bg-success text-success-foreground">Open</Badge>
    case 'booked':
      return <Badge className="bg-primary text-primary-foreground">Booked</Badge>
    case 'picked_up':
      return <Badge className="bg-accent text-accent-foreground">Picked Up</Badge>
    case 'in_transit':
      return <Badge className="bg-accent text-accent-foreground">In Transit</Badge>
    case 'delivered':
      return <Badge className="bg-success text-success-foreground">Delivered</Badge>
    case 'cancelled':
      return <Badge variant="destructive">Cancelled</Badge>
    default:
      return <Badge variant="outline">{status}</Badge>
  }
}

export function ShipmentCard({ shipment }: ShipmentCardProps) {
  return (
    <Link href={`/dashboard/shipments/${shipment._id}`}>
      <Card className="hover:shadow-md transition-shadow cursor-pointer group">
        <CardContent className="p-4">
          <div className="flex items-start justify-between">
            <div className="space-y-2 flex-1">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold">{shipment.title}</h3>
                {getStatusBadge(shipment.status)}
                {shipment.listingType === "instant" && (
                  <Badge variant="outline" className="text-accent">
                    Instant
                  </Badge>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <MapPin className="h-4 w-4" />
                  <span>
                    {shipment.pickup.city}, {shipment.pickup.state}
                  </span>
                  <ChevronRight className="h-4 w-4" />
                  <span>
                    {shipment.delivery.city}, {shipment.delivery.state}
                  </span>
                </div>

                {shipment.pickupDate?.earliest && (
                  <span className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {format(new Date(shipment.pickupDate.earliest), "MMM d, yyyy")}
                  </span>
                )}

                {shipment.pricing?.budget && (
                  <span className="flex items-center gap-1">
                    <DollarSign className="h-4 w-4" />
                    Budget: ${shipment.pricing.budget}
                  </span>
                )}

                {shipment.pricing?.fixedPrice && (
                  <span className="flex items-center gap-1">
                    <DollarSign className="h-4 w-4" />
                    ${shipment.pricing.fixedPrice}
                  </span>
                )}

                {shipment.distance && shipment.distance > 0 && (
                  <span className="flex items-center gap-1">
                    <Truck className="h-4 w-4" />
                    {shipment.distance.toFixed(0)} km
                  </span>
                )}
              </div>
            </div>

            <div className="text-right">
              {shipment.bidsCount !== undefined && shipment.bidsCount > 0 && (
                <div className="text-sm">
                  <span className="font-semibold text-primary">{shipment.bidsCount}</span>
                  <span className="text-muted-foreground"> bids</span>
                </div>
              )}
              <div className="text-xs text-muted-foreground mt-1">
                {shipment.createdAt
                  ? formatDistanceToNow(new Date(shipment.createdAt), { addSuffix: true })
                  : "Recently"}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
