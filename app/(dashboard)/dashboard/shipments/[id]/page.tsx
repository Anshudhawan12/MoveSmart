import { notFound, redirect } from 'next/navigation'
import { auth } from '@/lib/auth'
import { getShipmentById } from '@/lib/actions/shipments'
import { getShipments } from '@/lib/actions/shipments'
import { getBidsForShipment } from '@/lib/actions/bids'
import { ShipmentDetail } from '@/components/shipments/shipment-detail'

interface ShipmentPageProps {
  params: Promise<{ id: string }>
}

export default async function ShipmentPage({ params }: ShipmentPageProps) {
  const { id } = await params
  const session = await auth()

  if (!session?.user) {
    redirect('/auth/login')
  }

  let shipmentId = id

  // Handle numeric IDs like "1" - redirect to first real shipment
  if (/^\d+$/.test(id)) {
    const shipmentsResult = await getShipments({
      limit: 1,
    })
    
    if (shipmentsResult.success && shipmentsResult.shipments && shipmentsResult.shipments.length > 0) {
      shipmentId = (shipmentsResult.shipments[0] as any)._id
      redirect(`/dashboard/shipments/${shipmentId}`)
    } else {
      notFound()
    }
  }

  const [shipmentResult, bidsResult] = await Promise.all([
    getShipmentById(shipmentId),
    getBidsForShipment(shipmentId),
  ])

  if (!shipmentResult.success || !shipmentResult.shipment) {
    notFound()
  }

  const shipment = shipmentResult.shipment

  const bids = bidsResult.success
    ? ((bidsResult as { bids?: unknown[]; data?: unknown[] }).bids
      ?? (bidsResult as { data?: unknown[] }).data
      ?? [])
    : []

  const isShipper = session.user.id === shipment.shipper._id.toString()
  const isCarrier = session.user.role === 'carrier'
  const isAdmin = session.user.role === 'admin'

  // Check if current carrier has already bid
  const existingBid = isCarrier
    ? bids.find((bid: { carrier?: { _id: string } }) => 
        bid.carrier?._id === session.user.id
      )
    : null

  return (
    <ShipmentDetail
      shipment={shipment}
      bids={bids}
      isShipper={isShipper}
      isCarrier={isCarrier}
      isAdmin={isAdmin}
      existingBid={existingBid}
      currentUserId={session.user.id}
    />
  )
}
