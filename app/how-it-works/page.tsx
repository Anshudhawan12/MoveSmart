import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, Truck, BarChart3, Shield, Navigation, Clock, ArrowRight } from "lucide-react"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"

export const metadata = {
  title: "How It Works | MoveSmart",
}

const shipperSteps = [
  {
    number: 1,
    title: "Post a shipment",
    description: "Add pickup location, delivery destination, cargo details, weight, and timing preferences in our intuitive form.",
    icon: Truck,
  },
  {
    number: 2,
    title: "Get competitive bids",
    description: "Verified carriers review your load and bid for the work. Compare quotes side-by-side and choose the best match.",
    icon: BarChart3,
  },
  {
    number: 3,
    title: "Book & Track",
    description: "Confirm your booking and get real-time tracking updates throughout the shipment journey.",
    icon: Navigation,
  },
]

const carrierSteps = [
  {
    number: 1,
    title: "Browse Available Loads",
    description: "View loads posted by shippers with all details: pickup/delivery locations, cargo info, and pricing.",
    icon: Clock,
  },
  {
    number: 2,
    title: "Place Competitive Bids",
    description: "Analyze load details and submit your bid to win the freight. Set your own rates based on capacity and route.",
    icon: CheckCircle,
  },
  {
    number: 3,
    title: "Execute & Get Paid",
    description: "Once selected, manage the shipment with real-time communication and secure payment processing.",
    icon: Shield,
  },
]

const features = [
  {
    title: "Verified Carriers",
    description: "All carriers are verified and vetted for reliability and professionalism.",
  },
  {
    title: "Real-Time Tracking",
    description: "Track your shipment in real-time with GPS updates and notifications.",
  },
  {
    title: "Competitive Pricing",
    description: "Get multiple bids to ensure you're paying fair market rates.",
  },
  {
    title: "Secure Payments",
    description: "Transactions are protected with secure payment processing.",
  },
  {
    title: "24/7 Support",
    description: "Our support team is ready to help with any issues.",
  },
  {
    title: "No Hidden Fees",
    description: "Transparent pricing with no surprise charges.",
  },
]

export default function HowItWorksPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-primary/5 to-background px-4 py-20 md:py-32">
          <div className="mx-auto max-w-6xl">
            <div className="space-y-6">
              <div className="space-y-4">
                <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">MoveSmart Platform</p>
                <h1 className="text-5xl md:text-6xl font-bold tracking-tight">How It Works</h1>
                <p className="max-w-2xl text-xl text-muted-foreground">
                  Move freight smarter. Shippers post loads, carriers bid competitively, and everyone gets full visibility throughout the shipment.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg" className="h-12 px-8">
                  <Link href="/auth/register">
                    Get Started
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="h-12 px-8">
                  <Link href="/pricing">View Pricing</Link>
                </Button>
              </div>
            </div>
          </div>
          {/* Background decoration */}
          <div className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute right-0 top-0 h-[400px] w-[400px] rounded-full bg-primary/5 blur-3xl" />
          </div>
        </section>

      {/* Shippers Section */}
      <section className="border-b border-border bg-gradient-to-b from-background via-background to-muted/30 px-4 py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 space-y-3">
            <div className="inline-block rounded-full bg-blue-500/10 px-4 py-2">
              <p className="text-sm font-medium text-blue-600">For Shippers</p>
            </div>
            <h2 className="text-4xl font-bold">Three Steps to Ship Smarter</h2>
            <p className="text-lg text-muted-foreground">Post your load and let verified carriers compete for your business</p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {shipperSteps.map((step, index) => {
              const Icon = step.icon
              return (
                <div key={step.number} className="relative">
                  {/* Connection line */}
                  {index < shipperSteps.length - 1 && (
                    <div className="hidden absolute top-12 left-[60%] w-[40%] h-0.5 bg-gradient-to-r from-primary to-transparent md:block" />
                  )}
                  <Card className="border-border hover:shadow-lg transition-shadow h-full">
                    <CardHeader>
                      <div className="flex items-start gap-4 mb-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-blue-600 flex-shrink-0">
                          <span className="text-lg font-bold text-white">{step.number}</span>
                        </div>
                        <Icon className="h-6 w-6 text-primary mt-1" />
                      </div>
                      <CardTitle className="text-lg">{step.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                    </CardContent>
                  </Card>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Carriers Section */}
      <section className="border-b border-border bg-gradient-to-b from-muted/30 via-background to-background px-4 py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 space-y-3">
            <div className="inline-block rounded-full bg-orange-500/10 px-4 py-2">
              <p className="text-sm font-medium text-orange-600">For Carriers</p>
            </div>
            <h2 className="text-4xl font-bold">Maximize Your Earnings</h2>
            <p className="text-lg text-muted-foreground">Access a steady stream of vetted loads and grow your business</p>
          </div>
          <div className="grid gap-8 md:grid-cols-3">
            {carrierSteps.map((step, index) => {
              const Icon = step.icon
              return (
                <div key={step.number} className="relative">
                  {/* Connection line */}
                  {index < carrierSteps.length - 1 && (
                    <div className="hidden absolute top-12 left-[60%] w-[40%] h-0.5 bg-gradient-to-r from-orange-500 to-transparent md:block" />
                  )}
                  <Card className="border-border hover:shadow-lg transition-shadow h-full">
                    <CardHeader>
                      <div className="flex items-start gap-4 mb-4">
                        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-orange-600 flex-shrink-0">
                          <span className="text-lg font-bold text-white">{step.number}</span>
                        </div>
                        <Icon className="h-6 w-6 text-orange-500 mt-1" />
                      </div>
                      <CardTitle className="text-lg">{step.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground leading-relaxed">{step.description}</p>
                    </CardContent>
                  </Card>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="border-b border-border bg-gradient-to-b from-background via-muted/40 to-background px-4 py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center space-y-3">
            <div className="inline-block rounded-full bg-green-500/10 px-4 py-2">
              <p className="text-sm font-medium text-green-600">Why MoveSmart?</p>
            </div>
            <h2 className="text-4xl font-bold">Platform Built for Trust</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Features designed to protect both shippers and carriers while maximizing efficiency</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <Card key={feature.title} className="border-border hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    <div className="h-1 w-1 rounded-full bg-green-500" />
                    <CardTitle className="text-base">{feature.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="border-b border-border px-4 py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="rounded-2xl bg-gradient-to-br from-primary via-primary/90 to-primary/80 px-8 py-16 md:px-16 md:py-20 text-center space-y-6 text-primary-foreground">
            <h2 className="text-4xl md:text-5xl font-bold">Ready to Transform Your Logistics?</h2>
            <p className="text-lg text-primary-foreground/90 max-w-2xl mx-auto">
              Join hundreds of shippers and carriers already using MoveSmart to move freight more efficiently and profitably.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row justify-center pt-4">
              <Button asChild size="lg" variant="secondary" className="h-12 px-8">
                <Link href="/auth/register?role=shipper">
                  Sign Up as Shipper
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-12 px-8 bg-primary-foreground/10 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/20">
                <Link href="/auth/register?role=carrier">Sign Up as Carrier</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="border-b border-border bg-gradient-to-b from-background to-muted/20 px-4 py-20 md:py-28">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 space-y-3">
            <h2 className="text-4xl font-bold">Frequently Asked Questions</h2>
            <p className="text-lg text-muted-foreground">Everything you need to know about using MoveSmart</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="text-base">How much does it cost?</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground">
                Our pricing is transparent and competitive. Visit our pricing page for detailed information about our plans and fees.
              </CardContent>
            </Card>
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="text-base">How do I get paid as a carrier?</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground">
                Once you complete a shipment, payment is processed within 24-48 hours to your registered bank account.
              </CardContent>
            </Card>
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="text-base">Is my shipment insured?</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground">
                All shipments on MoveSmart are covered by our insurance program. Additional coverage options are available for valuable cargo.
              </CardContent>
            </Card>
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="text-base">How long does it take to get bids?</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground">
                Most loads receive bids within 30-60 minutes of posting. Premium members get priority visibility.
              </CardContent>
            </Card>
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="text-base">What if I need support?</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground">
                Our support team is available 24/7 via chat, email, and phone to help with any questions or issues.
              </CardContent>
            </Card>
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="text-base">Can I cancel a booking?</CardTitle>
              </CardHeader>
              <CardContent className="text-muted-foreground">
                Yes, you can cancel up to 2 hours before pickup. Late cancellations may incur fees depending on carrier agreement.
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="px-4 py-20 md:py-28">
        <div className="mx-auto max-w-6xl text-center space-y-6">
          <h2 className="text-4xl font-bold">Get started with MoveSmart today</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Join the platform that's transforming freight logistics. Fast, transparent, and fair for everyone.</p>
          <Button asChild size="lg" className="h-12 px-8">
            <Link href="/auth/register">
              Create Your Account
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
      </main>
      
      <Footer />
    </div>
  )
}
