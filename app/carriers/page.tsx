import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Check, Truck, Zap, TrendingUp, Shield, Clock, MapPin, DollarSign, ArrowRight, BarChart3 } from "lucide-react"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"

export const metadata = {
  title: "For Carriers | MoveSmart",
}

const features = [
  {
    icon: Zap,
    title: "Instant Load Access",
    description: "Browse hundreds of loads available in your preferred lanes and regions.",
  },
  {
    icon: TrendingUp,
    title: "Maximize Revenue",
    description: "Set your own rates and compete for loads you want at prices you choose.",
  },
  {
    icon: Clock,
    title: "Real-Time Notifications",
    description: "Get instant alerts when loads matching your preferences are posted.",
  },
  {
    icon: MapPin,
    title: "Smart Filtering",
    description: "Filter by lane, equipment type, load weight, and urgency level.",
  },
  {
    icon: Shield,
    title: "Verified Shippers",
    description: "All shippers are verified with payment guarantee and insurance coverage.",
  },
  {
    icon: DollarSign,
    title: "Secure Payment",
    description: "Get paid reliably within 24-48 hours after delivery confirmation.",
  },
]

const howItWorks = [
  {
    number: "01",
    title: "Complete Your Profile",
    description: "Add your equipment type, capacity, preferred lanes, and certifications.",
  },
  {
    number: "02",
    title: "Get Verified",
    description: "Submit your license, insurance, and safety records for approval.",
  },
  {
    number: "03",
    title: "Browse Loads",
    description: "Start exploring available shipments that match your lanes and capacity.",
  },
  {
    number: "04",
    title: "Bid & Win",
    description: "Place bids on loads that work for you at your desired rate.",
  },
  {
    number: "05",
    title: "Execute",
    description: "Pick up, transport, and deliver with real-time tracking.",
  },
  {
    number: "06",
    title: "Get Paid",
    description: "Receive payment automatically 24-48 hours after delivery.",
  },
]

const requirements = [
  "Valid commercial driver's license (CDL)",
  "Current truck insurance",
  "DOT compliance (FMCSA registration)",
  "Safe driving record",
  "Liability insurance minimum $750K",
  "Cargo insurance (optional but recommended)",
]

const stats = [
  { value: "50K+", label: "Loads per week" },
  { value: "10K+", label: "Active carriers" },
  { value: "$5M+", label: "Average daily volume" },
  { value: "4.8★", label: "Average rating" },
]

const earnings = [
  {
    scenario: "Full Truck",
    description: "Average full truckload",
    example: "$2,500 - $5,000 per load",
  },
  {
    scenario: "Regional Routes",
    description: "Local delivery contracts",
    example: "$500 - $1,500 per load",
  },
  {
    scenario: "Long Haul",
    description: "Cross-country shipments",
    example: "$3,000 - $8,000 per load",
  },
]

const faq = [
  {
    question: "How much does it cost to join?",
    answer: "It's completely free to join and browse loads. We only take a commission (5-8%) when you win a load. No monthly fees or subscriptions.",
  },
  {
    question: "How long does verification take?",
    answer: "Most carriers are verified within 24-48 hours. We need your CDL, insurance documents, and FMCSA records to ensure compliance.",
  },
  {
    question: "Can I set my own rates?",
    answer: "Absolutely. You control your bid amount on every load. Set rates that work for your business and profitability goals.",
  },
  {
    question: "What if I don't win a bid?",
    description: "If another carrier posts a lower bid, you don't pay anything. Continue browsing and bidding on other loads.",
  },
  {
    question: "How do I get paid?",
    answer: "We verify delivery and automatically process payment within 24-48 hours via ACH to your registered bank account.",
  },
  {
    question: "What if there's a dispute?",
    answer: "Our team helps resolve disputes quickly. All payments are secured with escrow protection for both shippers and carriers.",
  },
]

export default function CarriersPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-primary/5 to-background px-4 py-20 md:py-32">
          <div className="mx-auto max-w-6xl">
            <div className="space-y-6">
              <div className="space-y-4">
                <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">For Carriers</p>
                <h1 className="text-5xl md:text-6xl font-bold tracking-tight">Access loads. Win freight. Grow earnings.</h1>
                <p className="max-w-2xl text-xl text-muted-foreground">
                  Join thousands of carriers finding consistent, high-paying loads. Set your rates, control your schedule, build long-term shipper relationships.
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg" className="h-12 px-8">
                  <Link href="/auth/register?role=carrier">
                    Join as a Carrier
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="h-12 px-8">
                  <Link href="/load-board">Browse Sample Loads</Link>
                </Button>
              </div>
            </div>
          </div>
          {/* Background decoration */}
          <div className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute right-0 top-0 h-[400px] w-[400px] rounded-full bg-primary/5 blur-3xl" />
          </div>
        </section>

        {/* Stats Section */}
        <section className="border-b border-border bg-card px-4 py-12">
          <div className="mx-auto max-w-6xl">
            <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-3xl font-bold text-primary md:text-4xl">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-sm text-muted-foreground">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="border-b border-border bg-gradient-to-b from-background via-background to-muted/20 px-4 py-20 md:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="mb-12 space-y-3">
              <div className="inline-block rounded-full bg-orange-500/10 px-4 py-2">
                <p className="text-sm font-medium text-orange-600">Why Join MoveSmart?</p>
              </div>
              <h2 className="text-4xl font-bold">Built for Carrier Success</h2>
              <p className="text-lg text-muted-foreground">Everything you need to find loads and maximize earnings</p>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {features.map((feature) => {
                const Icon = feature.icon
                return (
                  <Card key={feature.title} className="border-border hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-center gap-3 mb-2">
                        <div className="h-10 w-10 rounded-lg bg-orange-500/10 flex items-center justify-center">
                          <Icon className="h-5 w-5 text-orange-600" />
                        </div>
                      </div>
                      <CardTitle className="text-lg">{feature.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">{feature.description}</p>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="border-b border-border bg-gradient-to-b from-muted/20 via-background to-background px-4 py-20 md:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="mb-12 space-y-3 text-center">
              <h2 className="text-4xl font-bold">Get Started in 6 Simple Steps</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">From signup to your first paid load in less than a day</p>
            </div>
            <div className="grid gap-8 md:grid-cols-3 lg:grid-cols-6">
              {howItWorks.map((step, idx) => (
                <div key={step.number} className="relative">
                  {idx < howItWorks.length - 1 && (
                    <div className="hidden absolute top-12 left-[60%] w-[40%] h-0.5 bg-gradient-to-r from-orange-500 to-transparent lg:block" />
                  )}
                  <div className="space-y-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-orange-500 to-orange-600 text-white font-bold">
                      {step.number}
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">{step.title}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{step.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Requirements Section */}
        <section className="border-b border-border bg-gradient-to-b from-background to-muted/30 px-4 py-20 md:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-12 md:grid-cols-2 items-center">
              <div className="space-y-6">
                <div className="space-y-3">
                  <h2 className="text-4xl font-bold">Carrier Requirements</h2>
                  <p className="text-lg text-muted-foreground">Quick eligibility checklist</p>
                </div>
                <div className="space-y-3">
                  {requirements.map((req, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <Check className="h-5 w-5 text-green-600 flex-shrink-0" />
                      <span className="text-foreground">{req}</span>
                    </div>
                  ))}
                </div>
              </div>
              <Card className="border-border bg-gradient-to-br from-orange-50/50 to-background">
                <CardHeader>
                  <CardTitle>Verification is Simple</CardTitle>
                  <CardDescription>We verify your credentials to protect both shippers and carriers</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-500/20 text-orange-600 text-sm font-bold">1</div>
                      <div>
                        <p className="font-medium">Provide basic info</p>
                        <p className="text-sm text-muted-foreground">Name, company, contact details</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-500/20 text-orange-600 text-sm font-bold">2</div>
                      <div>
                        <p className="font-medium">Upload documents</p>
                        <p className="text-sm text-muted-foreground">CDL, insurance, FMCSA records</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-500/20 text-orange-600 text-sm font-bold">3</div>
                      <div>
                        <p className="font-medium">We verify</p>
                        <p className="text-sm text-muted-foreground">Usually within 24-48 hours</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-500/20 text-green-600 text-sm font-bold">✓</div>
                      <div>
                        <p className="font-medium">Start earning</p>
                        <p className="text-sm text-muted-foreground">Browse and bid on tons of loads</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Earnings Potential Section */}
        <section className="border-b border-border bg-gradient-to-b from-muted/30 via-background to-background px-4 py-20 md:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="mb-12 space-y-3 text-center">
              <h2 className="text-4xl font-bold">Earning Potential Examples</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Real-world examples based on current market rates</p>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {earnings.map((earning, idx) => (
                <Card key={idx} className="border-border">
                  <CardHeader>
                    <CardTitle className="text-lg">{earning.scenario}</CardTitle>
                    <CardDescription>{earning.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="text-3xl font-bold text-orange-600">{earning.example}</div>
                    <p className="text-sm text-muted-foreground mt-3">
                      After 5-8% MoveSmart commission. Your exact earnings vary based on negotiated rates and market conditions.
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="border-b border-border px-4 py-20 md:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="rounded-2xl bg-gradient-to-br from-orange-500 via-orange-500/90 to-orange-600 px-8 py-16 md:px-16 md:py-20 text-center space-y-6 text-white">
              <h2 className="text-4xl md:text-5xl font-bold">Start finding loads today</h2>
              <p className="text-lg text-orange-50 max-w-2xl mx-auto">
                Join over 10,000 carriers already using MoveSmart to grow their business and increase profitability.
              </p>
              <Button asChild size="lg" variant="secondary" className="h-12 px-8">
                <Link href="/auth/register?role=carrier">
                  Sign Up Free
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <p className="text-sm text-orange-100">Verification typically takes 24-48 hours. Start browsing loads while we verify your documents.</p>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="border-b border-border bg-gradient-to-b from-background to-muted/20 px-4 py-20 md:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="mb-12 space-y-3">
              <h2 className="text-4xl font-bold">Frequently Asked Questions</h2>
              <p className="text-lg text-muted-foreground">Got questions? We have answers.</p>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              {faq.map((item, idx) => (
                <Card key={idx} className="border-border">
                  <CardHeader>
                    <CardTitle className="text-base">{item.question}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{item.answer}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="px-4 py-20 md:py-28">
          <div className="mx-auto max-w-6xl text-center space-y-6">
            <h2 className="text-4xl font-bold">Join thousands of successful carriers</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">MoveSmart is transforming how carriers find work. Be part of the movement.</p>
            <div className="flex flex-col gap-3 sm:flex-row justify-center">
              <Button asChild size="lg" className="h-12 px-8">
                <Link href="/auth/register?role=carrier">
                  Get Started Free
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="h-12 px-8">
                <Link href="/how-it-works">Learn More</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
