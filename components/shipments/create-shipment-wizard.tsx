"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { createShipment } from "@/lib/actions/shipments"
import { toast } from "sonner"
import { Plus, Trash2, ArrowRight, ArrowLeft } from "lucide-react"

interface ItemData {
  id: string
  description: string
  category: string
  quantity: number
  weight?: number
  weightUnit: "lbs" | "kg"
  dimensions?: {
    length: number
    width: number
    height: number
    unit: "in" | "ft"
  }
}

const CATEGORIES = [
  { value: "vehicle", label: "Vehicle" },
  { value: "furniture", label: "Furniture" },
  { value: "freight", label: "Freight" },
  { value: "household", label: "Household Goods" },
  { value: "equipment", label: "Equipment" },
  { value: "palletized", label: "Palletized Goods" },
  { value: "other", label: "Other" },
]

const DIMENSION_UNITS = [
  { value: "in", label: "Inches" },
  { value: "ft", label: "Feet" },
]

export function CreateShipmentWizard() {
  const router = useRouter()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [currentStep, setCurrentStep] = useState<"locations" | "items" | "dates" | "pricing" | "review">("locations")

  // Locations
  const [pickupAddress, setPickupAddress] = useState("")
  const [pickupCity, setPickupCity] = useState("")
  const [pickupState, setPickupState] = useState("")
  const [pickupZip, setPickupZip] = useState("")
  const [pickupCountry, setPickupCountry] = useState("USA")

  const [deliveryAddress, setDeliveryAddress] = useState("")
  const [deliveryCity, setDeliveryCity] = useState("")
  const [deliveryState, setDeliveryState] = useState("")
  const [deliveryZip, setDeliveryZip] = useState("")
  const [deliveryCountry, setDeliveryCountry] = useState("USA")

  // Items
  const [items, setItems] = useState<ItemData[]>([
    { id: "1", description: "", category: "", quantity: 1, weightUnit: "lbs" }
  ])

  // Dates
  const [pickupDateEarliest, setPickupDateEarliest] = useState("")
  const [pickupDateLatest, setPickupDateLatest] = useState("")
  const [deliveryDateLatest, setDeliveryDateLatest] = useState("")

  // Pricing
  const [listingType, setListingType] = useState<"auction" | "instant">("auction")
  const [budget, setBudget] = useState("")
  const [fixedPrice, setFixedPrice] = useState("")

  const addItem = () => {
    setItems([...items, { id: Date.now().toString(), description: "", category: "", quantity: 1, weightUnit: "lbs" }])
  }

  const removeItem = (id: string) => {
    if (items.length > 1) {
      setItems(items.filter(item => item.id !== id))
    }
  }

  const updateItem = (id: string, field: keyof ItemData, value: any) => {
    setItems(items.map(item => item.id === id ? { ...item, [field]: value } : item))
  }

  const updateItemDimensions = (id: string, field: string, value: any) => {
    setItems(items.map(item => 
      item.id === id 
        ? {
            ...item,
            dimensions: {
              ...(item.dimensions || { length: 0, width: 0, height: 0, unit: "in" }),
              [field]: value
            }
          }
        : item
    ))
  }

  const validateLocations = () => {
    const errors = []
    if (!pickupAddress) errors.push("Pickup address required")
    if (!pickupCity) errors.push("Pickup city required")
    if (!pickupState) errors.push("Pickup state required")
    if (!pickupZip) errors.push("Pickup zip code required")
    if (!deliveryAddress) errors.push("Delivery address required")
    if (!deliveryCity) errors.push("Delivery city required")
    if (!deliveryState) errors.push("Delivery state required")
    if (!deliveryZip) errors.push("Delivery zip code required")
    
    if (errors.length > 0) {
      toast.error(errors[0])
      return false
    }
    return true
  }

  const validateItems = () => {
    for (const item of items) {
      if (!item.description) {
        toast.error("Item description required")
        return false
      }
      if (!item.category) {
        toast.error("Item category required")
        return false
      }
    }
    return true
  }

  const validateDates = () => {
    if (!pickupDateEarliest) {
      toast.error("Pickup date required")
      return false
    }
    return true
  }

  const validatePricing = () => {
    if (listingType === "auction" && !budget) {
      toast.error("Budget required for auction")
      return false
    }
    if (listingType === "instant" && !fixedPrice) {
      toast.error("Price required for instant booking")
      return false
    }
    return true
  }

  const handleSubmit = async () => {
    if (!validateLocations() || !validateItems() || !validateDates() || !validatePricing()) {
      return
    }

    setIsSubmitting(true)

    try {
      const result = await createShipment({
        pickup: {
          address: pickupAddress,
          city: pickupCity,
          state: pickupState,
          zipCode: pickupZip,
          country: pickupCountry,
        },
        delivery: {
          address: deliveryAddress,
          city: deliveryCity,
          state: deliveryState,
          zipCode: deliveryZip,
          country: deliveryCountry,
        },
        pickupDate: {
          earliest: pickupDateEarliest,
          latest: pickupDateLatest || undefined,
        },
        deliveryDate: deliveryDateLatest ? { latest: deliveryDateLatest } : undefined,
        items: items.map(item => ({
          description: item.description,
          category: item.category as any,
          quantity: item.quantity,
          weight: item.weight ? parseFloat(String(item.weight)) : undefined,
          weightUnit: item.weightUnit,
          dimensions: item.dimensions?.length ? {
            length: item.dimensions.length,
            width: item.dimensions.width,
            height: item.dimensions.height,
            unit: item.dimensions.unit,
          } : undefined,
        })),
        listingType,
        pricing: {
          type: listingType === "instant" ? "fixed" : "auction",
          budget: budget ? parseFloat(budget) : undefined,
          fixedPrice: fixedPrice ? parseFloat(fixedPrice) : undefined,
          currency: "USD",
        },
      })

      if (result.success) {
        toast.success("Shipment created successfully!")
        router.push(`/dashboard/shipments/${result.shipmentId}`)
      } else {
        toast.error(result.error || "Failed to create shipment")
      }
    } catch (error) {
      console.error("Error:", error)
      toast.error("An error occurred")
    } finally {
      setIsSubmitting(false)
    }
  }

  const steps = ["locations", "items", "dates", "pricing", "review"]
  const stepIndex = steps.indexOf(currentStep)

  return (
    <div className="max-w-4xl mx-auto py-8">
      {/* Progress Tabs */}
      <div className="mb-8 flex gap-2 border-b">
        {steps.map((step) => (
          <button
            key={step}
            onClick={() => setCurrentStep(step as any)}
            className={`px-4 py-2 font-medium capitalize transition-colors ${
              currentStep === step 
                ? "border-b-2 border-primary text-primary" 
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {step}
          </button>
        ))}
      </div>

      <div className="space-y-6">
        {/* LOCATIONS */}
        {currentStep === "locations" && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Pickup Location</CardTitle>
                <CardDescription>Where will the carrier pick up the shipment?</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="pickup-address">Street Address *</Label>
                  <Input
                    id="pickup-address"
                    value={pickupAddress}
                    onChange={(e) => setPickupAddress(e.target.value)}
                    placeholder="123 Main Street"
                    className="mt-1"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="pickup-city">City *</Label>
                    <Input
                      id="pickup-city"
                      value={pickupCity}
                      onChange={(e) => setPickupCity(e.target.value)}
                      placeholder="Los Angeles"
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="pickup-state">State *</Label>
                    <Input
                      id="pickup-state"
                      value={pickupState}
                      onChange={(e) => setPickupState(e.target.value)}
                      placeholder="CA"
                      maxLength={2}
                      className="mt-1"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="pickup-zip">ZIP Code *</Label>
                    <Input
                      id="pickup-zip"
                      value={pickupZip}
                      onChange={(e) => setPickupZip(e.target.value)}
                      placeholder="90001"
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="pickup-country">Country</Label>
                    <Input
                      id="pickup-country"
                      value={pickupCountry}
                      onChange={(e) => setPickupCountry(e.target.value)}
                      placeholder="USA"
                      className="mt-1"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Delivery Location</CardTitle>
                <CardDescription>Where should the shipment be delivered?</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="delivery-address">Street Address *</Label>
                  <Input
                    id="delivery-address"
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    placeholder="456 Oak Avenue"
                    className="mt-1"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="delivery-city">City *</Label>
                    <Input
                      id="delivery-city"
                      value={deliveryCity}
                      onChange={(e) => setDeliveryCity(e.target.value)}
                      placeholder="San Francisco"
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="delivery-state">State *</Label>
                    <Input
                      id="delivery-state"
                      value={deliveryState}
                      onChange={(e) => setDeliveryState(e.target.value)}
                      placeholder="CA"
                      maxLength={2}
                      className="mt-1"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="delivery-zip">ZIP Code *</Label>
                    <Input
                      id="delivery-zip"
                      value={deliveryZip}
                      onChange={(e) => setDeliveryZip(e.target.value)}
                      placeholder="94102"
                      className="mt-1"
                    />
                  </div>
                  <div>
                    <Label htmlFor="delivery-country">Country</Label>
                    <Input
                      id="delivery-country"
                      value={deliveryCountry}
                      onChange={(e) => setDeliveryCountry(e.target.value)}
                      placeholder="USA"
                      className="mt-1"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* ITEMS */}
        {currentStep === "items" && (
          <div className="space-y-4">
            {items.map((item, index) => (
              <Card key={item.id}>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">Item {index + 1}</CardTitle>
                    {items.length > 1 && (
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => removeItem(item.id)}
                      >
                        <Trash2 className="h-4 w-4 text-destructive" />
                      </Button>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Basic Info */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label>Description *</Label>
                      <Input
                        value={item.description}
                        onChange={(e) => updateItem(item.id, "description", e.target.value)}
                        placeholder="e.g., Sofa, Engine Block"
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label>Category *</Label>
                      <Select value={item.category} onValueChange={(v) => updateItem(item.id, "category", v)}>
                        <SelectTrigger className="mt-1">
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          {CATEGORIES.map(cat => (
                            <SelectItem key={cat.value} value={cat.value}>{cat.label}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Quantity and Weight */}
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <Label>Quantity</Label>
                      <Input
                        type="number"
                        min={1}
                        value={item.quantity}
                        onChange={(e) => updateItem(item.id, "quantity", parseInt(e.target.value) || 1)}
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label>Weight</Label>
                      <Input
                        type="number"
                        value={item.weight || ""}
                        onChange={(e) => updateItem(item.id, "weight", e.target.value ? parseFloat(e.target.value) : undefined)}
                        placeholder="0"
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label>Unit</Label>
                      <Select value={item.weightUnit} onValueChange={(v: any) => updateItem(item.id, "weightUnit", v)}>
                        <SelectTrigger className="mt-1">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="lbs">lbs</SelectItem>
                          <SelectItem value="kg">kg</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <Separator />

                  {/* Dimensions */}
                  <div className="space-y-3">
                    <h4 className="font-medium">Dimensions (Optional)</h4>
                    <div className="grid grid-cols-4 gap-3">
                      <div>
                        <Label className="text-sm">Length</Label>
                        <Input
                          type="number"
                          placeholder="0"
                          value={item.dimensions?.length || ""}
                          onChange={(e) => updateItemDimensions(item.id, "length", e.target.value ? parseFloat(e.target.value) : 0)}
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label className="text-sm">Width</Label>
                        <Input
                          type="number"
                          placeholder="0"
                          value={item.dimensions?.width || ""}
                          onChange={(e) => updateItemDimensions(item.id, "width", e.target.value ? parseFloat(e.target.value) : 0)}
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label className="text-sm">Height</Label>
                        <Input
                          type="number"
                          placeholder="0"
                          value={item.dimensions?.height || ""}
                          onChange={(e) => updateItemDimensions(item.id, "height", e.target.value ? parseFloat(e.target.value) : 0)}
                          className="mt-1"
                        />
                      </div>
                      <div>
                        <Label className="text-sm">Unit</Label>
                        <Select 
                          value={item.dimensions?.unit || "in"} 
                          onValueChange={(v: any) => updateItemDimensions(item.id, "unit", v)}
                        >
                          <SelectTrigger className="mt-1">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            {DIMENSION_UNITS.map(u => (
                              <SelectItem key={u.value} value={u.value}>{u.label}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}

            <Button onClick={addItem} variant="outline" className="w-full">
              <Plus className="h-4 w-4 mr-2" />
              Add Another Item
            </Button>
          </div>
        )}

        {/* DATES */}
        {currentStep === "dates" && (
          <Card>
            <CardHeader>
              <CardTitle>Schedule</CardTitle>
              <CardDescription>When do you need this shipment picked up and delivered?</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="pickup-earliest">Pickup Date (Earliest) *</Label>
                <Input
                  id="pickup-earliest"
                  type="date"
                  value={pickupDateEarliest}
                  onChange={(e) => setPickupDateEarliest(e.target.value)}
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="pickup-latest">Pickup Date (Latest)</Label>
                <Input
                  id="pickup-latest"
                  type="date"
                  value={pickupDateLatest}
                  onChange={(e) => setPickupDateLatest(e.target.value)}
                  className="mt-1"
                />
              </div>
              <div>
                <Label htmlFor="delivery-date">Delivery Date (By)</Label>
                <Input
                  id="delivery-date"
                  type="date"
                  value={deliveryDateLatest}
                  onChange={(e) => setDeliveryDateLatest(e.target.value)}
                  className="mt-1"
                />
              </div>
            </CardContent>
          </Card>
        )}

        {/* PRICING */}
        {currentStep === "pricing" && (
          <Card>
            <CardHeader>
              <CardTitle>Listing Type & Pricing</CardTitle>
              <CardDescription>How do you want to get carriers?</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <RadioGroup value={listingType} onValueChange={(v) => setListingType(v as "auction" | "instant")}>
                <div className="space-y-4">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="auction" id="auction" />
                    <Label htmlFor="auction" className="font-medium cursor-pointer">Auction - Carriers bid for your shipment</Label>
                  </div>
                  {listingType === "auction" && (
                    <div className="ml-6 space-y-2">
                      <Label htmlFor="budget">Maximum Budget ($) *</Label>
                      <Input
                        id="budget"
                        type="number"
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                        placeholder="0"
                        className="mt-1"
                      />
                    </div>
                  )}
                </div>

                <Separator />

                <div className="space-y-4">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="instant" id="instant" />
                    <Label htmlFor="instant" className="font-medium cursor-pointer">Instant Booking - Set a fixed price</Label>
                  </div>
                  {listingType === "instant" && (
                    <div className="ml-6 space-y-2">
                      <Label htmlFor="fixedPrice">Shipping Price ($) *</Label>
                      <Input
                        id="fixedPrice"
                        type="number"
                        value={fixedPrice}
                        onChange={(e) => setFixedPrice(e.target.value)}
                        placeholder="0"
                        className="mt-1"
                      />
                    </div>
                  )}
                </div>
              </RadioGroup>
            </CardContent>
          </Card>
        )}

        {/* REVIEW */}
        {currentStep === "review" && (
          <Card>
            <CardHeader>
              <CardTitle>Review Your Shipment</CardTitle>
              <CardDescription>Make sure everything looks correct before posting</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h4 className="font-semibold mb-2">Pickup</h4>
                <p className="text-sm text-muted-foreground">{pickupAddress}<br/>{pickupCity}, {pickupState} {pickupZip}</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Delivery</h4>
                <p className="text-sm text-muted-foreground">{deliveryAddress}<br/>{deliveryCity}, {deliveryState} {deliveryZip}</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Items ({items.length})</h4>
                <div className="space-y-1">
                  {items.map((item, i) => (
                    <p key={item.id} className="text-sm text-muted-foreground">
                      {i + 1}. {item.description} ({item.quantity}x) - {CATEGORIES.find(c => c.value === item.category)?.label}
                    </p>
                  ))}
                </div>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Schedule</h4>
                <p className="text-sm text-muted-foreground">
                  Pickup: {new Date(pickupDateEarliest).toLocaleDateString()}
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Pricing</h4>
                <p className="text-sm text-muted-foreground">
                  {listingType === 'auction' ? `Budget: $${budget}` : `Fixed Price: $${fixedPrice}`}
                </p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Navigation */}
      <div className="mt-8 flex gap-4 justify-between">
        <Button
          variant="outline"
          onClick={() => {
            setCurrentStep(steps[Math.max(0, stepIndex - 1)] as any)
          }}
          disabled={stepIndex === 0}
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back
        </Button>

        {currentStep !== "review" && (
          <Button
            onClick={() => {
              if (currentStep === "locations" && !validateLocations()) return
              if (currentStep === "items" && !validateItems()) return
              if (currentStep === "dates" && !validateDates()) return
              if (currentStep === "pricing" && !validatePricing()) return
              setCurrentStep(steps[Math.min(steps.length - 1, stepIndex + 1)] as any)
            }}
          >
            Next
            <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
        )}

        {currentStep === "review" && (
          <Button
            onClick={handleSubmit}
            disabled={isSubmitting}
            size="lg"
          >
            {isSubmitting ? "Creating..." : "Post Shipment"}
          </Button>
        )}
      </div>
    </div>
  )
}
