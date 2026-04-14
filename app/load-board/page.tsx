import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Clock, Package, DollarSign, Truck, Filter, ArrowRight, CheckCircle } from "lucide-react"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"

export const metadata = {
  title: "Load Board | MoveSmart",
}

// Sample loads for display
const sampleLoads = [
  {
    id: 1,
    pickupCity: "Los Angeles",
    pickupState: "CA",
    deliveryCity: "Phoenix",
    deliveryState: "AZ",
    distance: 373,
    weight: "24,000 lbs",
    equipmentType: "Dry Van",
    rate: "$2,100",
    deadline: "Today by 6 PM",
    postedTime: "2 hours ago",
    bids: 12,
    status: "active",
  },
  {
    id: 2,
    pickupCity: "Dallas",
    pickupState: "TX",
    deliveryCity: "Houston",
    deliveryState: "TX",
    distance: 240,
    weight: "18,000 lbs",
    equipmentType: "Dry Van",
    rate: "$980",
    deadline: "Today by 11 PM",
    postedTime: "1 hour ago",
    bids: 8,
    status: "active",
  },
  {
    id: 3,
    pickupCity: "Chicago",
    pickupState: "IL",
    deliveryCity: "Indianapolis",
    deliveryState: "IN",
    distance: 183,
    weight: "22,000 lbs",
    equipmentType: "Refrigerated",
    rate: "$1,450",
    deadline: "Tomorrow by 8 AM",
    postedTime: "30 minutes ago",
    bids: 5,
    status: "active",
  },
  {
    id: 4,
    pickupCity: "Atlanta",
    pickupState: "GA",
    deliveryCity: "Miami",
    deliveryState: "FL",
    distance: 660,
    weight: "25,000 lbs",
    equipmentType: "Dry Van",
    rate: "$3,200",
    deadline: "Tomorrow by 2 PM",
    postedTime: "45 minutes ago",
    bids: 3,
    status: "active",
  },
  {
    id: 5,
    pickupCity: "Denver",
    pickupState: "CO",
    deliveryCity: "Salt Lake City",
    deliveryState: "UT",
    distance: 525,
    weight: "20,000 lbs",
    equipmentType: "Flatbed",
    rate: "$2,650",
    deadline: "In 2 days",
    postedTime: "3 hours ago",
    bids: 7,
    status: "active",
  },
  {
    id: 6,
    pickupCity: "Seattle",
    pickupState: "WA",
    deliveryCity: "Portland",
    deliveryState: "OR",
    distance: 174,
    weight: "16,000 lbs",
    equipmentType: "Dry Van",
    rate: "$850",
    deadline: "Today by 9 PM",
    postedTime: "1 hour ago",
    bids: 11,
    status: "active",
  },
]

const benefits = [
  {
    icon: Package,
    title: "Hundreds of Active Loads",
    description: "Browse updated daily with shipments matching your lanes and equipment",
  },
  {
    icon: DollarSign,
    title: "Competitive Rates",
    description: "Control your bids and set prices that work for your business",
  },
  {
    icon: Clock,
    title: "Real-Time Availability",
    description: "See loads as soon as they're posted with instant notifications",
  },
  {
    icon: CheckCircle,
    title: "Verified Shippers",
    description: "All loads from vetted shippers with payment guarantees",
  },
]

export default function LoadBoardPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-primary/5 to-background px-4 py-20 md:py-32">
          <div className="mx-auto max-w-6xl">
            <div className="space-y-6">
              <div className="space-y-4">
                <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Load Board</p>
                <h1 className="text-5xl md:text-6xl font-bold tracking-tight">Find Your Next Load</h1>
                <p className="max-w-2xl text-xl text-muted-foreground">
                  Browse active shipments, bid on loads that fit your lane, and start earning today. Real loads from real shippers.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg" className="h-12 px-8">
                  <Link href="/auth/register?role=carrier">
                    Start Bidding
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="h-12 px-8">
                  <Link href="/carriers">Learn More</Link>
                </Button>
              </div>
            </div>
          </div>
          {/* Background decoration */}
          <div className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute right-0 top-0 h-[400px] w-[400px] rounded-full bg-primary/5 blur-3xl" />
          </div>
        </section>

        {/* Benefits Section */}
        <section className="border-b border-border bg-card px-4 py-12">
          <div className="mx-auto max-w-6xl">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
              {benefits.map((benefit) => {
                const Icon = benefit.icon
                return (
                  <div key={benefit.title} className="text-center">
                    <div className="flex justify-center mb-3">
                      <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                    </div>
                    <h3 className="font-semibold text-foreground">{benefit.title}</h3>
                    <p className="text-sm text-muted-foreground mt-2">{benefit.description}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Load Board with Filter */}
        <section className="border-b border-border bg-gradient-to-b from-background via-background to-muted/20 px-4 py-20 md:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="mb-12 space-y-6">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <h2 className="text-4xl font-bold">Active Loads</h2>
                  <p className="text-muted-foreground mt-2">Sign in to filter and bid on loads</p>
                </div>
                <Button asChild variant="outline" size="lg">
                  <Link href="/auth/login">
                    <Filter className="mr-2 h-4 w-4" />
                    Advanced Filters
                  </Link>
                </Button>
              </div>

              {/* Load Cards */}
              <div className="grid gap-4">
                {sampleLoads.map((load) => (
                  <Card key={load.id} className="border-border hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-6">
                        {/* Route */}
                        <div className="lg:col-span-2">
                          <div className="flex items-center gap-3 mb-2">
                            <MapPin className="h-5 w-5 text-primary flex-shrink-0" />
                            <div>
                              <div className="font-semibold">
                                {load.pickupCity}, {load.pickupState}
                              </div>
                              <div className="text-sm text-muted-foreground">Pick-up</div>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <MapPin className="h-5 w-5 text-green-600 flex-shrink-0" />
                            <div>
                              <div className="font-semibold">
                                {load.deliveryCity}, {load.deliveryState}
                              </div>
                              <div className="text-sm text-muted-foreground">Delivery • {load.distance} mi</div>
                            </div>
                          </div>
                        </div>

                        {/* Load Details */}
                        <div className="space-y-2">
                          <div>
                            <div className="text-sm text-muted-foreground">Equipment</div>
                            <Badge variant="outline">{load.equipmentType}</Badge>
                          </div>
                          <div>
                            <div className="text-sm text-muted-foreground">Weight</div>
                            <div className="font-semibold">{load.weight}</div>
                          </div>
                        </div>

                        {/* Rate & Deadline */}
                        <div className="space-y-2">
                          <div>
                            <div className="text-sm text-muted-foreground">Rate</div>
                            <div className="text-2xl font-bold text-green-600">{load.rate}</div>
                          </div>
                          <div>
                            <div className="text-sm text-muted-foreground">Deadline</div>
                            <div className="text-sm font-semibold">{load.deadline}</div>
                          </div>
                        </div>

                        {/* Meta */}
                        <div className="flex flex-col justify-between">
                          <div>
                            <div className="text-sm text-muted-foreground">{load.postedTime}</div>
                            <div className="text-sm text-muted-foreground">{load.bids} bids</div>
                          </div>
                          <Button asChild size="sm">
                            <Link href="/auth/register?role=carrier">Place Bid</Link>
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Load Board Note */}
              <Card className="border-border bg-gradient-to-r from-blue-500/10 to-blue-500/5">
                <CardContent className="p-6">
                  <p className="text-sm text-muted-foreground">
                    <strong>Note:</strong> These are sample loads for preview only. <Link href="/auth/register?role=carrier" className="text-primary hover:underline font-medium">Sign up as a carrier</Link> to see real-time loads, place actual bids, and start earning.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="border-b border-border bg-gradient-to-b from-muted/20 via-background to-background px-4 py-20 md:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="mb-12 space-y-3 text-center">
              <h2 className="text-4xl font-bold">How to Use the Load Board</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Simple steps to bid on loads</p>
            </div>
            <div className="grid gap-8 md:grid-cols-4">
              <Card className="border-border">
                <CardHeader>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary font-bold mb-2">
                    1
                  </div>
                  <CardTitle className="text-lg">Browse Loads</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Filter by lane, equipment type, rate range, and deadline to find loads that work for you.
                  </p>
                </CardContent>
              </Card>
              <Card className="border-border">
                <CardHeader>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary font-bold mb-2">
                    2
                  </div>
                  <CardTitle className="text-lg">Review Details</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Check shipper reviews, load details, pickup/delivery times, and current bids.
                  </p>
                </CardContent>
              </Card>
              <Card className="border-border">
                <CardHeader>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary font-bold mb-2">
                    3
                  </div>
                  <CardTitle className="text-lg">Place Your Bid</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Bid what you want to earn. Your bid is only visible to the shipper, not other carriers.
                  </p>
                </CardContent>
              </Card>
              <Card className="border-border">
                <CardHeader>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary font-bold mb-2">
                    4
                  </div>
                  <CardTitle className="text-lg">Get Booked</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    If selected, complete the load and get paid within 24-48 hours after delivery.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="border-b border-border px-4 py-20 md:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="rounded-2xl bg-gradient-to-br from-primary via-primary/90 to-primary/80 px-8 py-16 md:px-16 md:py-20 text-center space-y-6 text-primary-foreground">
              <h2 className="text-4xl md:text-5xl font-bold">Ready to start bidding?</h2>
              <p className="text-lg text-primary-foreground/90 max-w-2xl mx-auto">
                Sign up as a carrier to access hundreds of loads, bid competitively, and grow your business.
              </p>
              <Button asChild size="lg" variant="secondary" className="h-12 px-8">
                <Link href="/auth/register?role=carrier">
                  Create Carrier Account
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Features Highlight */}
        <section className="px-4 py-20 md:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-12 md:grid-cols-2 items-center">
              <div className="space-y-6">
                <h2 className="text-4xl font-bold">Smart Load Board Features</h2>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-green-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-semibold text-foreground">Real-time Updates</h3>
                      <p className="text-muted-foreground text-sm">New loads posted throughout the day</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-green-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-semibold text-foreground">Custom Filters</h3>
                      <p className="text-muted-foreground text-sm">Save preferences for your perfect load</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-green-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-semibold text-foreground">Smart Notifications</h3>
                      <p className="text-muted-foreground text-sm">Get alerts only for loads matching your needs</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-green-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-semibold text-foreground">Shipper Ratings</h3>
                      <p className="text-muted-foreground text-sm">See ratings and reviews before bidding</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-green-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-semibold text-foreground">Mobile App</h3>
                      <p className="text-muted-foreground text-sm">Bid from anywhere, anytime</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle className="h-6 w-6 text-green-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-semibold text-foreground">Dispute Resolution</h3>
                      <p className="text-muted-foreground text-sm">We help resolve any issues quickly</p>
                    </div>
                  </div>
                </div>
              </div>
              <Card className="border-border lg:scale-105">
                <CardHeader>
                  <CardTitle>Why Choose MoveSmart's Load Board?</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3 text-sm">
                    <p className="text-muted-foreground">
                      Unlike traditional freight boards, MoveSmart brings shippers and carriers together directly on one platform:
                    </p>
                    <ul className="space-y-2 text-muted-foreground list-disc list-inside">
                      <li>No middlemen or brokers taking cuts</li>
                      <li>Direct communication with shippers</li>
                      <li>Competitive rates set by the market</li>
                      <li>Secure payments with escrow protection</li>
                      <li>Full transparency throughout</li>
                      <li>Build long-term shipper relationships</li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
