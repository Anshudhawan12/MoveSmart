import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Check, X, ArrowRight } from "lucide-react"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"

export const metadata = {
  title: "Pricing | MoveSmart",
}

const shipperPlans = [
  {
    name: "Starter",
    price: "Free",
    period: "always",
    description: "Perfect for getting started with your first shipments",
    features: [
      { included: true, text: "List unlimited shipments" },
      { included: true, text: "Receive carrier bids" },
      { included: true, text: "Real-time tracking" },
      { included: true, text: "Basic customer support" },
      { included: false, text: "Priority bid notifications" },
      { included: false, text: "Advanced analytics" },
      { included: false, text: "Dedicated support" },
    ],
    cta: "Get Started",
    href: "/auth/register?role=shipper",
  },
  {
    name: "Professional",
    price: "2.5%",
    period: "per transaction",
    description: "For growing shipping operations",
    featured: true,
    features: [
      { included: true, text: "Unlimited shipments" },
      { included: true, text: "Priority bid notifications" },
      { included: true, text: "Real-time tracking & updates" },
      { included: true, text: "Advanced carrier filtering" },
      { included: true, text: "Performance analytics" },
      { included: false, text: "Custom integrations" },
      { included: false, text: "Dedicated support" },
    ],
    cta: "Start Professional",
    href: "/auth/register?role=shipper&plan=professional",
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "pricing",
    description: "For high-volume shipping needs",
    features: [
      { included: true, text: "Everything in Professional" },
      { included: true, text: "Custom pricing tiers" },
      { included: true, text: "API access" },
      { included: true, text: "Custom integrations" },
      { included: true, text: "Dedicated account manager" },
      { included: true, text: "White-label options" },
      { included: true, text: "Priority support" },
    ],
    cta: "Contact Sales",
    href: "/contact-sales?type=shipper",
  },
]

const carrierPlans = [
  {
    name: "Independent",
    price: "Free",
    period: "always",
    description: "Start finding loads immediately",
    features: [
      { included: true, text: "Browse all available loads" },
      { included: true, text: "Submit bids" },
      { included: true, text: "Real-time notifications" },
      { included: true, text: "Basic support" },
      { included: false, text: "Load preferences" },
      { included: false, text: "Advanced analytics" },
      { included: false, text: "Dedicated support" },
    ],
    cta: "Get Started",
    href: "/auth/register?role=carrier",
  },
  {
    name: "Professional",
    price: "5-8%",
    period: "commission",
    description: "Grow your carrier business",
    featured: true,
    features: [
      { included: true, text: "Smart load matching" },
      { included: true, text: "Customizable load preferences" },
      { included: true, text: "Performance analytics" },
      { included: true, text: "Monthly payouts" },
      { included: true, text: "Priority customer support" },
      { included: false, text: "White-label options" },
      { included: false, text: "Dedicated support manager" },
    ],
    cta: "Start Professional",
    href: "/auth/register?role=carrier&plan=professional",
  },
  {
    name: "Fleet",
    price: "Custom",
    period: "pricing",
    description: "For fleet operations and enterprises",
    features: [
      { included: true, text: "Everything in Professional" },
      { included: true, text: "Custom commission rates" },
      { included: true, text: "API access" },
      { included: true, text: "Fleet management tools" },
      { included: true, text: "Driver management" },
      { included: true, text: "Dedicated account manager" },
      { included: true, text: "Premium support" },
    ],
    cta: "Contact Sales",
    href: "/contact-sales?type=carrier",
  },
]

const faq = [
  {
    question: "How are shippers charged?",
    answer: "Shippers list for free. We only charge a small percentage (typically 2.5%) when you successfully book a carrier. No hidden fees or charges for failed bookings.",
  },
  {
    question: "How are carriers paid?",
    answer: "Carriers earn money from the rates they bid. We take a small commission (5-8% on Professional plan) from each booking. You keep the majority of the revenue.",
  },
  {
    question: "Are there setup fees?",
    answer: "No setup fees whatsoever. It's completely free to join and start using the platform. You only pay when you make money.",
  },
  {
    question: "Can I upgrade or downgrade plans?",
    answer: "Yes! You can change your plan at any time. If you upgrade, you'll be charged a prorated amount for the remainder of your billing cycle.",
  },
  {
    question: "Is there a long-term contract?",
    answer: "No contracts. You're free to leave anytime. However, most users stay because they see real value in the platform's features and savings.",
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept all major credit cards, bank transfers, and ACH for invoiced amounts. Payouts to carriers are done via ACH or direct bank transfer.",
  },
]

export default function PricingPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-primary/5 to-background px-4 py-20 md:py-32">
          <div className="mx-auto max-w-6xl">
            <div className="space-y-6 text-center">
              <div className="space-y-4">
                <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Pricing</p>
                <h1 className="text-5xl md:text-6xl font-bold tracking-tight">Simple, Honest, Transparent</h1>
                <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                  No hidden fees. No surprises. Pay only for the value you get. Whether you're shipping one load or managing a fleet, our pricing scales with you.
                </p>
              </div>
            </div>
          </div>
          {/* Background decoration */}
          <div className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute right-0 top-0 h-[400px] w-[400px] rounded-full bg-primary/5 blur-3xl" />
          </div>
        </section>

        {/* Shippers Pricing Section */}
        <section className="border-b border-border bg-gradient-to-b from-background via-background to-muted/30 px-4 py-20 md:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="mb-12 space-y-3">
              <div className="inline-block rounded-full bg-blue-500/10 px-4 py-2">
                <p className="text-sm font-medium text-blue-600">For Shippers</p>
              </div>
              <h2 className="text-4xl font-bold">Shipper Pricing Plans</h2>
              <p className="text-lg text-muted-foreground">Start free, only pay when you book a carrier</p>
            </div>
            <div className="grid gap-8 md:grid-cols-3">
              {shipperPlans.map((plan) => (
                <Card
                  key={plan.name}
                  className={`border-border flex flex-col ${
                    plan.featured ? "ring-2 ring-primary md:scale-105 md:z-10" : ""
                  }`}
                >
                  {plan.featured && (
                    <div className="bg-primary text-primary-foreground px-4 py-2 text-center text-sm font-medium">
                      Most Popular
                    </div>
                  )}
                  <CardHeader>
                    <CardTitle className="text-2xl">{plan.name}</CardTitle>
                    <p className="text-sm text-muted-foreground">{plan.description}</p>
                  </CardHeader>
                  <CardContent className="flex-1 space-y-6">
                    <div className="space-y-2">
                      <div className="text-4xl font-bold">{plan.price}</div>
                      <p className="text-sm text-muted-foreground">{plan.period}</p>
                    </div>
                    <Button asChild className="w-full" size="lg">
                      <Link href={plan.href}>{plan.cta}</Link>
                    </Button>
                    <div className="space-y-3 border-t border-border pt-6">
                      {plan.features.map((feature, idx) => (
                        <div key={idx} className="flex items-start gap-3">
                          {feature.included ? (
                            <Check className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                          ) : (
                            <X className="h-5 w-5 text-muted-foreground flex-shrink-0 mt-0.5" />
                          )}
                          <span
                            className={`text-sm ${
                              feature.included ? "text-foreground" : "text-muted-foreground"
                            }`}
                          >
                            {feature.text}
                          </span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Carriers Pricing Section */}
        <section className="border-b border-border bg-gradient-to-b from-muted/30 via-background to-background px-4 py-20 md:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="mb-12 space-y-3">
              <div className="inline-block rounded-full bg-orange-500/10 px-4 py-2">
                <p className="text-sm font-medium text-orange-600">For Carriers</p>
              </div>
              <h2 className="text-4xl font-bold">Carrier Pricing Plans</h2>
              <p className="text-lg text-muted-foreground">Earn more, pay a small commission</p>
            </div>
            <div className="grid gap-8 md:grid-cols-3">
              {carrierPlans.map((plan) => (
                <Card
                  key={plan.name}
                  className={`border-border flex flex-col ${
                    plan.featured ? "ring-2 ring-orange-500 md:scale-105 md:z-10" : ""
                  }`}
                >
                  {plan.featured && (
                    <div className="bg-orange-500 text-primary-foreground px-4 py-2 text-center text-sm font-medium">
                      Most Popular
                    </div>
                  )}
                  <CardHeader>
                    <CardTitle className="text-2xl">{plan.name}</CardTitle>
                    <p className="text-sm text-muted-foreground">{plan.description}</p>
                  </CardHeader>
                  <CardContent className="flex-1 space-y-6">
                    <div className="space-y-2">
                      <div className="text-4xl font-bold">{plan.price}</div>
                      <p className="text-sm text-muted-foreground">{plan.period}</p>
                    </div>
                    <Button asChild className="w-full" size="lg">
                      <Link href={plan.href}>{plan.cta}</Link>
                    </Button>
                    <div className="space-y-3 border-t border-border pt-6">
                      {plan.features.map((feature, idx) => (
                        <div key={idx} className="flex items-start gap-3">
                          {feature.included ? (
                            <Check className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
                          ) : (
                            <X className="h-5 w-5 text-muted-foreground flex-shrink-0 mt-0.5" />
                          )}
                          <span
                            className={`text-sm ${
                              feature.included ? "text-foreground" : "text-muted-foreground"
                            }`}
                          >
                            {feature.text}
                          </span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Breakdown Section */}
        <section className="border-b border-border bg-gradient-to-b from-background via-muted/20 to-background px-4 py-20 md:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="mb-12 space-y-3 text-center">
              <h2 className="text-4xl font-bold">How Pricing Works</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Understand exactly where your money goes</p>
            </div>
            <div className="grid gap-8 md:grid-cols-3">
              <Card className="border-border">
                <CardHeader>
                  <CardTitle>Shipper Example</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>You pay carrier:</span>
                      <span className="font-bold">$1,000</span>
                    </div>
                    <div className="flex justify-between text-muted-foreground">
                      <span>MoveSmart fee (2.5%):</span>
                      <span>-$25</span>
                    </div>
                    <div className="border-t border-border pt-2 flex justify-between font-bold">
                      <span>Carrier receives:</span>
                      <span>$975</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card className="border-border">
                <CardHeader>
                  <CardTitle>Carrier Example</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span>Load pays:</span>
                      <span className="font-bold">$1,000</span>
                    </div>
                    <div className="flex justify-between text-muted-foreground">
                      <span>Commission (5-8%):</span>
                      <span>-$70</span>
                    </div>
                    <div className="border-t border-border pt-2 flex justify-between font-bold">
                      <span>You receive:</span>
                      <span>$930</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
              <Card className="border-border">
                <CardHeader>
                  <CardTitle>What You Get</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-green-600" />
                    <span>Verified network</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-green-600" />
                    <span>Real-time tracking</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-green-600" />
                    <span>24/7 support</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-green-600" />
                    <span>Secure payments</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-green-600" />
                    <span>Dispute resolution</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="border-b border-border bg-gradient-to-b from-background to-muted/20 px-4 py-20 md:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="mb-12 space-y-3">
              <h2 className="text-4xl font-bold">Frequently Asked Questions</h2>
              <p className="text-lg text-muted-foreground">Have questions about pricing? We have answers.</p>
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

        {/* CTA Section */}
        <section className="border-b border-border px-4 py-20 md:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="rounded-2xl bg-gradient-to-br from-primary via-primary/90 to-primary/80 px-8 py-16 md:px-16 md:py-20 text-center space-y-6 text-primary-foreground">
              <h2 className="text-4xl md:text-5xl font-bold">No setup fees. No contracts.</h2>
              <p className="text-lg text-primary-foreground/90 max-w-2xl mx-auto">
                Start for free today. It takes just a few minutes to join thousands of shippers and carriers already using MoveSmart.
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

        {/* Final note */}
        <section className="px-4 py-16 md:py-20">
          <div className="mx-auto max-w-6xl text-center space-y-4">
            <p className="text-muted-foreground">Have questions about pricing? <Link href="/help" className="text-primary hover:underline font-medium">Check our help center</Link> or <Link href="/contact" className="text-primary hover:underline font-medium">contact our sales team</Link>.</p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
