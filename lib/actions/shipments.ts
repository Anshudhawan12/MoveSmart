"use server"

import { revalidatePath } from "next/cache"
import { auth } from "@/lib/auth"
import { connectToDatabase } from "@/lib/db/mongodb"
import { Shipment, type ShipmentStatus } from "@/lib/db/models/shipment"
import { User } from "@/lib/db/models/user"
import { Types } from "mongoose"
import { z } from "zod"

// Validation schemas
const locationSchema = z.object({
  address: z.string().min(1, "Address is required"),
  city: z.string().min(1, "City is required"),
  state: z.string().min(1, "State is required"),
  zipCode: z.string().min(1, "ZIP code is required"),
  country: z.string().default("India"),
  coordinates: z.object({
    lat: z.number(),
    lng: z.number(),
  }).optional(),
})

const itemSchema = z.object({
  description: z.string().min(1, "Description is required"),
  category: z.enum([
    "vehicle",
    "furniture",
    "freight",
    "household",
    "equipment",
    "palletized",
    "other",
  ]),
  quantity: z.number().min(1).default(1),
  weight: z.number().optional(),
  weightUnit: z.enum(["lbs", "kg"]).default("lbs"),
  dimensions: z.object({
    length: z.number().optional(),
    width: z.number().optional(),
    height: z.number().optional(),
    unit: z.enum(["in", "ft", "cm", "m"]).default("in"),
  }).optional(),
})

const createShipmentSchema = z.object({
  pickup: locationSchema,
  delivery: locationSchema,
  pickupDate: z.object({
    earliest: z.string(),
    latest: z.string().optional(),
  }),
  deliveryDate: z.object({
    earliest: z.string().optional(),
    latest: z.string().optional(),
  }).optional(),
  items: z.array(itemSchema).min(1, "At least one item is required"),
  specialRequirements: z.array(z.string()).optional(),
  listingType: z.enum(["auction", "instant"]),
  pricing: z.object({
    type: z.enum(["auction", "fixed"]),
    budget: z.number().optional(),
    fixedPrice: z.number().optional(),
    currency: z.string().default("USD"),
  }),
  photos: z.array(z.string()).optional(),
  notes: z.string().optional(),
})

export type CreateShipmentInput = z.infer<typeof createShipmentSchema>

export async function createShipment(input: CreateShipmentInput) {
  try {
    const session = await auth()
    
    if (!session?.user?.id) {
      return { success: false, error: "You must be logged in to create a shipment" }
    }

    await connectToDatabase()

    // Check user verification status
    const user = await User.findById(session.user.id)
    if (!user) {
      return { success: false, error: "User not found" }
    }

    if (user.verificationStatus !== "approved") {
      return { success: false, error: "Your account must be verified before posting shipments" }
    }

    if (user.role !== "shipper" && user.role !== "admin") {
      return { success: false, error: "Only shippers can create shipments" }
    }

    // Validate input
    const validated = createShipmentSchema.parse(input)

    // Calculate estimated distance (simplified - in production use routing API)
    const estimatedDistance = validated.pickup.coordinates && validated.delivery.coordinates
      ? calculateDistance(
          validated.pickup.coordinates.lat,
          validated.pickup.coordinates.lng,
          validated.delivery.coordinates.lat,
          validated.delivery.coordinates.lng
        )
      : 0

    // Create shipment
    const shipment = await Shipment.create({
      shipperId: session.user.id,
      pickup: {
        address: validated.pickup.address,
        city: validated.pickup.city,
        state: validated.pickup.state,
        zipCode: validated.pickup.zipCode,
        country: validated.pickup.country,
        dateWindow: {
          start: new Date(validated.pickupDate.earliest),
          end: validated.pickupDate.latest ? new Date(validated.pickupDate.latest) : new Date(validated.pickupDate.earliest),
        },
        ...(validated.pickup.coordinates && 
           typeof validated.pickup.coordinates.lat === 'number' && 
           typeof validated.pickup.coordinates.lng === 'number' && 
           (validated.pickup.coordinates.lat !== 0 || validated.pickup.coordinates.lng !== 0) ? {
          coordinates: { type: "Point", coordinates: [validated.pickup.coordinates.lng, validated.pickup.coordinates.lat] }
        } : {}),
      },
      delivery: {
        address: validated.delivery.address,
        city: validated.delivery.city,
        state: validated.delivery.state,
        zipCode: validated.delivery.zipCode,
        country: validated.delivery.country,
        dateWindow: {
          start: validated.deliveryDate?.earliest ? new Date(validated.deliveryDate.earliest) : new Date(validated.pickupDate.earliest),
          end: validated.deliveryDate?.latest ? new Date(validated.deliveryDate.latest) : new Date(validated.pickupDate.earliest),
        },
        ...(validated.delivery.coordinates && 
           typeof validated.delivery.coordinates.lat === 'number' && 
           typeof validated.delivery.coordinates.lng === 'number' && 
           (validated.delivery.coordinates.lat !== 0 || validated.delivery.coordinates.lng !== 0) ? {
          coordinates: { type: "Point", coordinates: [validated.delivery.coordinates.lng, validated.delivery.coordinates.lat] }
        } : {}),
      },
      distance: estimatedDistance ?? 0,
      estimatedDuration: 0,
      items: validated.items.map((item) => {
        const mappedItem: any = {
          description: item.description,
          category: item.category === "palletized" ? "pallets" : item.category,
          quantity: item.quantity,
          weight: item.weight ?? 0,
          photos: [],
          specialHandling: [],
        }
        
        // Only include dimensions if provided
        if (item.dimensions && (item.dimensions.length || item.dimensions.width || item.dimensions.height)) {
          mappedItem.dimensions = {
            length: item.dimensions.length,
            width: item.dimensions.width,
            height: item.dimensions.height,
          }
        }
        
        return mappedItem
      }),
      totalWeight: validated.items.reduce((sum, item) => sum + (item.weight ?? 0), 0),
      listingType: validated.listingType,
      pricing: {
        budget: validated.pricing.budget,
        fixedPrice: validated.pricing.fixedPrice,
        acceptedPrice: undefined,
        platformFee: undefined,
        carrierPayout: undefined,
      },
      auction: validated.listingType === "auction"
        ? {
            endsAt: new Date(validated.pickupDate.latest ?? validated.pickupDate.earliest),
            totalBids: 0,
          }
        : undefined,
      instant: validated.listingType === "instant"
        ? {
            expiresAt: new Date(validated.pickupDate.latest ?? validated.pickupDate.earliest),
            isUrgent: false,
          }
        : undefined,
      tracking: {
        statusHistory: [],
      },
      deliveryConfirmation: undefined,
      viewCount: 0,
      bidCount: 0,
      status: "open",
    } as any) as any

    revalidatePath("/dashboard")
    revalidatePath("/load-board")

    return { 
      success: true,
      shipmentId: shipment._id.toString(),
      message: "Shipment created successfully" 
    }
  } catch (error) {
    console.error("Error creating shipment:", error)
    if (error instanceof z.ZodError) {
      console.error("Validation errors:", error.errors)
      return { success: false, error: `Validation error: ${error.errors[0].message}` }
    }
    
    const errorMessage = error instanceof Error ? error.message : String(error)
    console.error("Detailed error:", errorMessage)
    return { success: false, error: `Failed to create shipment: ${errorMessage}` }
  }
}

export async function getShipments(filters?: {
  status?: string
  shipperId?: string
  carrierId?: string
  page?: number
  limit?: number
}) {
  try {
    await connectToDatabase()

    const query: Record<string, unknown> = {}
    
    if (filters?.status) {
      query.status = filters.status
    }
    if (filters?.shipperId) {
      query.shipperId = filters.shipperId
    }
    if (filters?.carrierId) {
      query.carrierId = filters.carrierId
    }

    const page = filters?.page || 1
    const limit = filters?.limit || 20
    const skip = (page - 1) * limit

    const [shipments, total] = await Promise.all([
      Shipment.find(query)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .populate("shipperId", "firstName lastName companyName profileImage")
        .lean(),
      Shipment.countDocuments(query),
    ])

    return {
      success: true,
      shipments: (shipments as any[]).map(s => {
        const shipmentObj: any = {
          _id: s._id?.toString?.() || String(s._id),
          title: s.title || 
            (s.items?.[0]?.description) || 
            `Shipment from ${s.pickup?.city || 'Unknown'} to ${s.delivery?.city || 'Unknown'}`,
          status: s.status || "draft",
          listingType: s.listingType || "auction",
          pickup: {
            city: s.pickup?.city || "",
            state: s.pickup?.state || "",
          },
          delivery: {
            city: s.delivery?.city || "",
            state: s.delivery?.state || "",
          },
          pickupDate: {
            earliest: s.pickup?.dateWindow?.start ? new Date(s.pickup.dateWindow.start).toISOString() : null,
            latest: s.pickup?.dateWindow?.end ? new Date(s.pickup.dateWindow.end).toISOString() : null,
          },
          pricing: {
            budget: s.pricing?.budget,
            fixedPrice: s.pricing?.fixedPrice,
          },
          distance: s.distance || 0,
          createdAt: s.createdAt ? new Date(s.createdAt).toISOString() : new Date().toISOString(),
        }

        if (typeof s.shipperId === "object" && s.shipperId) {
          shipmentObj.shipperId = {
            _id: (s.shipperId._id?.toString?.() || String(s.shipperId._id)) as string,
            firstName: s.shipperId.firstName,
            lastName: s.shipperId.lastName,
            companyName: s.shipperId.companyName,
            profileImage: s.shipperId.profileImage,
          }
        } else {
          shipmentObj.shipperId = s.shipperId
        }

        return shipmentObj
      }),
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    }
  } catch (error) {
    console.error("Error fetching shipments:", error)
    return { success: false, error: "Failed to fetch shipments" }
  }
}

export async function getShipmentById(id: string) {
  try {
    if (!Types.ObjectId.isValid(id)) {
      return { success: false, error: "Shipment not found" }
    }

    await connectToDatabase()

    const shipment = await Shipment.findById(id)
      .populate("shipperId", "firstName lastName companyName profileImage rating stats email")
      .lean()

    if (!shipment) {
      return { success: false, error: "Shipment not found" }
    }

    const shipmentData = shipment as any

    // Transform shipper data to expected format
    const shipperId = shipmentData.shipperId
    const shipper = shipperId ? {
      _id: typeof shipperId._id === "string" ? shipperId._id : (shipperId._id?.toString?.() || String(shipperId._id)),
      firstName: shipperId.firstName || "",
      lastName: shipperId.lastName || "",
      companyName: shipperId.companyName,
      profileImage: shipperId.profileImage,
      email: shipperId.email || "",
      rating: shipperId.rating?.average,
      stats: shipperId.stats,
    } : null

    // Transform pickup and delivery dates
    const transformedShipment = {
      _id: shipmentData._id?.toString?.() || String(shipmentData._id),
      title: shipmentData.title || 
        (shipmentData.items?.[0]?.description) || 
        `Shipment from ${shipmentData.pickup?.city || 'Unknown'} to ${shipmentData.delivery?.city || 'Unknown'}`,
      description: shipmentData.description,
      shipper: shipper || {
        _id: "",
        firstName: "Unknown",
        lastName: "",
        email: "",
      },
      items: shipmentData.items?.map((item: any) => ({
        description: item.description,
        quantity: item.quantity,
        weight: item.weight,
        weightUnit: item.weightUnit,
        dimensions: item.dimensions,
        category: item.category,
        specialHandling: item.specialHandling,
        photos: item.photos,
        _id: item._id?.toString?.() || String(item._id),
      })) || [],
      pickup: {
        address: shipmentData.pickup?.address,
        city: shipmentData.pickup?.city,
        state: shipmentData.pickup?.state,
        zipCode: shipmentData.pickup?.zipCode,
        country: shipmentData.pickup?.country,
        contactName: shipmentData.pickup?.contactName,
        contactPhone: shipmentData.pickup?.contactPhone,
        instructions: shipmentData.pickup?.instructions,
        coordinates: shipmentData.pickup?.coordinates?.coordinates 
          ? { lat: shipmentData.pickup.coordinates.coordinates[1], lng: shipmentData.pickup.coordinates.coordinates[0] }
          : undefined,
      },
      delivery: {
        address: shipmentData.delivery?.address,
        city: shipmentData.delivery?.city,
        state: shipmentData.delivery?.state,
        zipCode: shipmentData.delivery?.zipCode,
        country: shipmentData.delivery?.country,
        contactName: shipmentData.delivery?.contactName,
        contactPhone: shipmentData.delivery?.contactPhone,
        instructions: shipmentData.delivery?.instructions,
        coordinates: shipmentData.delivery?.coordinates?.coordinates 
          ? { lat: shipmentData.delivery.coordinates.coordinates[1], lng: shipmentData.delivery.coordinates.coordinates[0] }
          : undefined,
      },
      pickupDate: {
        earliest: shipmentData.pickup?.dateWindow?.start ? new Date(shipmentData.pickup.dateWindow.start).toISOString() : null,
        latest: shipmentData.pickup?.dateWindow?.end ? new Date(shipmentData.pickup.dateWindow.end).toISOString() : null,
        flexible: shipmentData.pickup?.dateWindow?.flexible || false,
      },
      deliveryDate: shipmentData.delivery?.dateWindow?.start ? {
        earliest: new Date(shipmentData.delivery.dateWindow.start).toISOString(),
        latest: shipmentData.delivery?.dateWindow?.end ? new Date(shipmentData.delivery.dateWindow.end).toISOString() : null,
      } : undefined,
      listingType: shipmentData.listingType,
      pricing: shipmentData.pricing,
      distance: shipmentData.distance,
      status: shipmentData.status,
      createdAt: shipmentData.createdAt ? new Date(shipmentData.createdAt).toISOString() : null,
      expiresAt: shipmentData.expiresAt ? new Date(shipmentData.expiresAt).toISOString() : null,
      photos: shipmentData.photos,
    }

    return {
      success: true,
      shipment: transformedShipment,
    }
  } catch (error) {
    // Invalid ObjectIds should behave like "not found" without noisy server errors.
    if (error && typeof error === "object" && "name" in error && error.name === "CastError") {
      return { success: false, error: "Shipment not found" }
    }
    console.error("Error fetching shipment:", error)
    return { success: false, error: "Failed to fetch shipment" }
  }
}

export async function searchShipments(params: {
  // Location-based search
  pickupCity?: string
  pickupState?: string
  pickupLat?: number
  pickupLng?: number
  pickupRadius?: number // in km
  
  // Destination-based search  
  deliveryCity?: string
  deliveryState?: string
  deliveryLat?: number
  deliveryLng?: number
  
  // Route-based search (along a route)
  routeStart?: { lat: number; lng: number }
  routeEnd?: { lat: number; lng: number }
  routeRadius?: number // km deviation from route
  
  // Filters
  category?: string
  minWeight?: number
  maxWeight?: number
  listingType?: "auction" | "instant"
  minPrice?: number
  maxPrice?: number
  pickupDateStart?: string
  pickupDateEnd?: string
  
  // Pagination
  page?: number
  limit?: number
}) {
  try {
    await connectToDatabase()

    const query: Record<string, unknown> = {
      status: "active",
    }

    // Location filters
    if (params.pickupCity) {
      query["pickup.city"] = { $regex: params.pickupCity, $options: "i" }
    }
    if (params.pickupState) {
      query["pickup.state"] = { $regex: params.pickupState, $options: "i" }
    }
    if (params.deliveryCity) {
      query["delivery.city"] = { $regex: params.deliveryCity, $options: "i" }
    }
    if (params.deliveryState) {
      query["delivery.state"] = { $regex: params.deliveryState, $options: "i" }
    }

    // Category filter
    if (params.category) {
      query["items.category"] = params.category
    }

    // Listing type
    if (params.listingType) {
      query.listingType = params.listingType
    }

    // Date range
    if (params.pickupDateStart || params.pickupDateEnd) {
      query["pickupDate.earliest"] = {}
      if (params.pickupDateStart) {
        (query["pickupDate.earliest"] as Record<string, Date>).$gte = new Date(params.pickupDateStart)
      }
      if (params.pickupDateEnd) {
        (query["pickupDate.earliest"] as Record<string, Date>).$lte = new Date(params.pickupDateEnd)
      }
    }

    // Price range
    if (params.minPrice || params.maxPrice) {
      query["$or"] = [
        params.minPrice && params.maxPrice
          ? { "pricing.budget": { $gte: params.minPrice, $lte: params.maxPrice } }
          : params.minPrice
          ? { "pricing.budget": { $gte: params.minPrice } }
          : { "pricing.budget": { $lte: params.maxPrice } },
        params.minPrice && params.maxPrice
          ? { "pricing.fixedPrice": { $gte: params.minPrice, $lte: params.maxPrice } }
          : params.minPrice
          ? { "pricing.fixedPrice": { $gte: params.minPrice } }
          : { "pricing.fixedPrice": { $lte: params.maxPrice } },
      ]
    }

    const page = params.page || 1
    const limit = params.limit || 20
    const skip = (page - 1) * limit

    let shipments: any[] = await Shipment.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .populate("shipperId", "firstName lastName companyName profileImage rating")
      .lean()

    // If doing radius search, filter by distance
    if (params.pickupLat && params.pickupLng && params.pickupRadius) {
      shipments = shipments.filter(s => {
        if (!s.pickup.coordinates?.coordinates?.[0] || !s.pickup.coordinates?.coordinates?.[1]) return true
        const distance = calculateDistance(
          params.pickupLat!,
          params.pickupLng!,
          s.pickup.coordinates.coordinates[1],
          s.pickup.coordinates.coordinates[0]
        )
        return distance <= params.pickupRadius!
      })
    }

    // If doing route-based search, calculate detour distance
    if (params.routeStart && params.routeEnd && params.routeRadius) {
      shipments = shipments.filter(s => {
        if (!s.pickup.coordinates?.coordinates?.[0] || !s.delivery.coordinates?.coordinates?.[0]) return false
        
        const detour = calculateRouteDetour(
          params.routeStart!,
          params.routeEnd!,
          { lat: s.pickup.coordinates.coordinates[1], lng: s.pickup.coordinates.coordinates[0] },
          { lat: s.delivery.coordinates.coordinates[1], lng: s.delivery.coordinates.coordinates[0] }
        )
        
        return detour <= params.routeRadius!
      }).map(s => ({
        ...s,
        detourDistance: calculateRouteDetour(
          params.routeStart!,
          params.routeEnd!,
          { lat: s.pickup.coordinates!.coordinates[1], lng: s.pickup.coordinates!.coordinates[0] },
          { lat: s.delivery.coordinates!.coordinates[1], lng: s.delivery.coordinates!.coordinates[0] }
        ),
      }))
    }

    const total = await Shipment.countDocuments(query)

    return {
      success: true,
      shipments: shipments.map(s => ({
        ...s,
        _id: s._id.toString(),
        title: s.title || 
          (s.items?.[0]?.description) || 
          `Shipment from ${s.pickup?.city || 'Unknown'} to ${s.delivery?.city || 'Unknown'}`,
      })),
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit),
      },
    }
  } catch (error) {
    console.error("Error searching shipments:", error)
    return { success: false, error: "Failed to search shipments" }
  }
}

export async function updateShipmentStatus(
  shipmentId: string,
  status: ShipmentStatus,
  updateData?: Record<string, unknown>
) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return { success: false, error: "Not authenticated" }
    }

    await connectToDatabase()

    const shipment = await Shipment.findById(shipmentId) as any
    if (!shipment) {
      return { success: false, error: "Shipment not found" }
    }

    // Only shipper, assigned carrier, or admin can update
    const user = await User.findById(session.user.id)
    if (!user) {
      return { success: false, error: "User not found" }
    }

    const isShipper = shipment.shipperId.toString() === session.user.id
    const isCarrier = shipment.carrierId?.toString() === session.user.id
    const isAdmin = user.role === "admin"

    if (!isShipper && !isCarrier && !isAdmin) {
      return { success: false, error: "Not authorized to update this shipment" }
    }

    // Add to status history
    shipment.tracking ??= {}
    shipment.tracking.statusHistory ??= []
    shipment.tracking.statusHistory.push({
      status,
      timestamp: new Date(),
      note: updateData?.notes as string,
    })

    shipment.status = status
    
    if (updateData) {
      Object.assign(shipment, updateData)
    }

    await shipment.save()

    revalidatePath("/dashboard")
    revalidatePath(`/shipments/${shipmentId}`)

    return { success: true, message: "Shipment updated successfully" }
  } catch (error) {
    console.error("Error updating shipment:", error)
    return { success: false, error: "Failed to update shipment" }
  }
}

export async function deleteShipment(shipmentId: string) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return { success: false, error: "Not authenticated" }
    }

    await connectToDatabase()

    const shipment = await Shipment.findById(shipmentId)
    if (!shipment) {
      return { success: false, error: "Shipment not found" }
    }

    // Only shipper or admin can delete
    const user = await User.findById(session.user.id)
    if (!user) {
      return { success: false, error: "User not found" }
    }

    const isShipper = shipment.shipperId.toString() === session.user.id
    const isAdmin = user.role === "admin"

    if (!isShipper && !isAdmin) {
      return { success: false, error: "Not authorized to delete this shipment" }
    }

    // Can only delete draft or cancelled shipments
    if (!["draft", "cancelled"].includes(shipment.status)) {
      return { success: false, error: "Can only delete draft or cancelled shipments" }
    }

    await Shipment.deleteOne({ _id: shipmentId })

    revalidatePath("/dashboard")
    revalidatePath("/dashboard/shipments")

    return { success: true, message: "Shipment deleted successfully" }
  } catch (error) {
    console.error("Error deleting shipment:", error)
    return { success: false, error: "Failed to delete shipment" }
  }
}

export async function cancelShipment(shipmentId: string, reason?: string) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return { success: false, error: "Not authenticated" }
    }

    await connectToDatabase()

    const shipment = await Shipment.findById(shipmentId)
    if (!shipment) {
      return { success: false, error: "Shipment not found" }
    }

    // Only shipper or admin can cancel
    const user = await User.findById(session.user.id)
    if (!user) {
      return { success: false, error: "User not found" }
    }

    const isShipper = shipment.shipperId.toString() === session.user.id
    const isAdmin = user.role === "admin"

    if (!isShipper && !isAdmin) {
      return { success: false, error: "Not authorized to cancel this shipment" }
    }

    // Can only cancel draft or open shipments
    if (!["draft", "open"].includes(shipment.status)) {
      return { 
        success: false, 
        error: `Cannot cancel ${shipment.status} shipments. Only draft or open shipments can be cancelled.` 
      }
    }

    // Update shipment status
    shipment.status = "cancelled"
    
    // Add to status history
    const shipmentData = shipment as any
    shipmentData.tracking ??= { statusHistory: [] }
    shipmentData.tracking.statusHistory ??= []
    shipmentData.tracking.statusHistory.push({
      status: "cancelled",
      timestamp: new Date(),
      note: reason || "Shipment cancelled by shipper",
    })

    await shipment.save()

    revalidatePath("/dashboard")
    revalidatePath("/dashboard/shipments")
    revalidatePath(`/dashboard/shipments/${shipmentId}`)

    return { success: true, message: "Shipment cancelled successfully" }
  } catch (error) {
    console.error("Error cancelling shipment:", error)
    return { success: false, error: "Failed to cancel shipment" }
  }
}

// Helper functions
function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371 // Earth's radius in km
  const dLat = toRad(lat2 - lat1)
  const dLon = toRad(lon2 - lon1)
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) * Math.sin(dLon / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return R * c
}

function toRad(deg: number): number {
  return deg * (Math.PI / 180)
}

function calculateRouteDetour(
  routeStart: { lat: number; lng: number },
  routeEnd: { lat: number; lng: number },
  pickupPoint: { lat: number; lng: number },
  deliveryPoint: { lat: number; lng: number }
): number {
  // Calculate direct route distance
  const directDistance = calculateDistance(
    routeStart.lat,
    routeStart.lng,
    routeEnd.lat,
    routeEnd.lng
  )

  // Calculate route with detour
  const detourDistance =
    calculateDistance(routeStart.lat, routeStart.lng, pickupPoint.lat, pickupPoint.lng) +
    calculateDistance(pickupPoint.lat, pickupPoint.lng, deliveryPoint.lat, deliveryPoint.lng) +
    calculateDistance(deliveryPoint.lat, deliveryPoint.lng, routeEnd.lat, routeEnd.lng)

  return detourDistance - directDistance
}
