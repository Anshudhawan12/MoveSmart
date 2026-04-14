import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Search, MessageCircle, Mail, Phone, Book, Zap, DollarSign, Shield, Settings, HelpCircle, ArrowRight } from "lucide-react"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"

export const metadata = {
  title: "Help Center | MoveSmart",
}

const shipperGuides = [
  {
    icon: Zap,
    title: "Getting Started as a Shipper",
    description: "Learn how to create your account, list your first shipment, and receive bids from carriers.",
    link: "#shipper-getting-started",
  },
  {
    icon: Book,
    title: "Posting Shipments",
    description: "Step-by-step guide to listing loads with all necessary details to attract quality bids.",
    link: "#posting-shipments",
  },
  {
    icon: DollarSign,
    title: "Understanding Shipper Pricing",
    description: "How MoveSmart's transaction fees work and what you'll pay when you book a carrier.",
    link: "#shipper-pricing",
  },
  {
    icon: Shield,
    title: "Payment & Protection",
    description: "Learn about secure escrow payments, guarantees, and what happens if there's an issue.",
    link: "#payment-protection",
  },
]

const carrierGuides = [
  {
    icon: Zap,
    title: "Getting Started as a Carrier",
    description: "Verification process, profile setup, and how to start browsing available loads.",
    link: "#carrier-getting-started",
  },
  {
    icon: Book,
    title: "Browsing & Bidding on Loads",
    description: "How to search loads, read shipper details, and place competitive bids.",
    link: "#browsing-bidding",
  },
  {
    icon: DollarSign,
    title: "Earnings & Payouts",
    description: "How you earn money, commission structure, and when you receive payment.",
    link: "#earnings-payouts",
  },
  {
    icon: Settings,
    title: "Managing Your Profile",
    description: "Update equipment, lanes, certifications, and communication preferences.",
    link: "#managing-profile",
  },
]

const shipperFaqs = [
  {
    question: "How do I post a shipment?",
    answer: "Once logged in, go to 'Post Shipment' and fill in your pickup location, delivery location, cargo details, weight, and deadline. You can add special requirements, and then submit. Carriers will start bidding within minutes.",
  },
  {
    question: "How much do I pay to list a shipment?",
    answer: "Listing is completely free! You only pay a small transaction fee (typically 2.5%) when you accept a bid and book a carrier. No fees for failed or cancelled bookings.",
  },
  {
    question: "What if I don't get any bids?",
    answer: "If a load doesn't attract bids within a set time, you can re-list it, adjust your rate, or modify the details. You can also contact support for guidance on making your load more attractive to carriers.",
  },
  {
    question: "How do I choose which carrier to book?",
    answer: "Review carrier profiles, ratings from previous shippers, their experience, equipment type, and bids. You can also contact carriers directly before making a decision. Choose the one that best fits your needs.",
  },
  {
    question: "Can I track my shipment in real-time?",
    answer: "Yes! Once a load is booked, you'll get real-time GPS tracking, delivery updates, and notifications. Both you and the carrier can communicate through the platform.",
  },
  {
    question: "What happens if there's a problem with delivery?",
    answer: "Contact support immediately. We have a dispute resolution team that investigates issues and works with both parties. Your payment is held in escrow until delivery is confirmed, protecting your interests.",
  },
]

const carrierFaqs = [
  {
    question: "What do I need to join as a carrier?",
    answer: "You'll need a valid CDL, current commercial truck insurance, DOT compliance (FMCSA registration), clean driving record, and liability insurance (minimum $750K). Most carriers are verified within 24-48 hours.",
  },
  {
    question: "How do I bid on loads?",
    answer: "Browse the load board, filter by your lanes and equipment, review load details and shipper ratings, and submit your bid. You control the price you want to charge. Your bid is confidential and only visible to the shipper.",
  },
  {
    question: "What if I don't win a bid?",
    answer: "No problem! You don't pay anything if you don't win. Continue browsing and bidding on other loads that match your routes. The more you bid, the higher your chances of winning work.",
  },
  {
    question: "When do I get paid?",
    answer: "Once you deliver and the shipper confirms, we verify the delivery and process payment. Most carriers receive payment within 24-48 hours via ACH to their registered bank account.",
  },
  {
    question: "What are the commission rates?",
    answer: "On the Professional plan, we take 5-8% commission from each booking. On the Independent plan (free), there's no commission. Enterprise plans have custom rates. The exact percentage depends on your plan and account history.",
  },
  {
    question: "Can I reject loads after I win the bid?",
    answer: "You should only bid on loads you're committed to. If you reject after winning, it may affect your rating. It's better to bid on loads that fit your schedule and equipment.",
  },
]

const contactReasons = [
  {
    icon: MessageCircle,
    title: "Live Chat Support",
    description: "Chat with our support team for quick answers",
    available: "24/7",
  },
  {
    icon: Mail,
    title: "Email Support",
    description: "Send detailed inquiries to our support team",
    available: "Response within 2 hours",
  },
  {
    icon: Phone,
    title: "Phone Support",
    description: "Call our support team for urgent issues",
    available: "24/7 for active shippers/carriers",
  },
  {
    icon: HelpCircle,
    title: "Knowledge Base",
    description: "Access our complete documentation and guides",
    available: "Always available",
  },
]

export default function HelpPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-primary/5 to-background px-4 py-20 md:py-32">
          <div className="mx-auto max-w-6xl">
            <div className="space-y-6 text-center">
              <div className="space-y-4">
                <p className="text-sm font-medium uppercase tracking-[0.2em] text-primary">Help Center</p>
                <h1 className="text-5xl md:text-6xl font-bold tracking-tight">How can we help?</h1>
                <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                  Find answers, guides, and support for using MoveSmart. Whether you're a shipper or carrier, we've got you covered.
                </p>
              </div>
              <div className="flex justify-center pt-4">
                <div className="w-full max-w-md">
                  <div className="relative">
                    <Search className="absolute left-4 top-3.5 h-5 w-5 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder="Search help articles..."
                      className="w-full pl-12 pr-4 py-2 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Background decoration */}
          <div className="pointer-events-none absolute inset-0 -z-10">
            <div className="absolute right-0 top-0 h-[400px] w-[400px] rounded-full bg-primary/5 blur-3xl" />
          </div>
        </section>

        {/* Quick Contact Section */}
        <section className="border-b border-border bg-card px-4 py-12">
          <div className="mx-auto max-w-6xl">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
              {contactReasons.map((contact) => {
                const Icon = contact.icon
                return (
                  <div key={contact.title} className="flex flex-col gap-2">
                    <div className="flex items-center gap-2">
                      <Icon className="h-5 w-5 text-primary" />
                      <h3 className="font-semibold text-foreground">{contact.title}</h3>
                    </div>
                    <p className="text-sm text-muted-foreground">{contact.description}</p>
                    <p className="text-xs text-primary font-medium">{contact.available}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* Shipper Guides Section */}
        <section className="border-b border-border bg-gradient-to-b from-background via-background to-muted/30 px-4 py-20 md:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="mb-12 space-y-3">
              <div className="inline-block rounded-full bg-blue-500/10 px-4 py-2">
                <p className="text-sm font-medium text-blue-600">For Shippers</p>
              </div>
              <h2 className="text-4xl font-bold">Getting Started & Guides</h2>
              <p className="text-lg text-muted-foreground">Everything you need to know about posting shipments and managing bids</p>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {shipperGuides.map((guide) => {
                const Icon = guide.icon
                return (
                  <Card key={guide.title} className="border-border hover:shadow-lg transition-shadow cursor-pointer">
                    <CardHeader>
                      <div className="flex items-center gap-3 mb-2">
                        <div className="h-10 w-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
                          <Icon className="h-5 w-5 text-blue-600" />
                        </div>
                      </div>
                      <CardTitle className="text-lg">{guide.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">{guide.description}</p>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        </section>

        {/* Shipper FAQs */}
        <section className="border-b border-border bg-gradient-to-b from-muted/30 via-background to-background px-4 py-20 md:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="mb-12">
              <h2 className="text-4xl font-bold mb-3">Shipper FAQs</h2>
              <p className="text-lg text-muted-foreground">Quick answers to common shipper questions</p>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              {shipperFaqs.map((faq, idx) => (
                <Card key={idx} className="border-border">
                  <CardHeader>
                    <CardTitle className="text-base">{faq.question}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{faq.answer}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Carrier Guides Section */}
        <section className="border-b border-border bg-gradient-to-b from-background via-background to-muted/20 px-4 py-20 md:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="mb-12 space-y-3">
              <div className="inline-block rounded-full bg-orange-500/10 px-4 py-2">
                <p className="text-sm font-medium text-orange-600">For Carriers</p>
              </div>
              <h2 className="text-4xl font-bold">Getting Started & Guides</h2>
              <p className="text-lg text-muted-foreground">Everything you need to find loads and manage earnings</p>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {carrierGuides.map((guide) => {
                const Icon = guide.icon
                return (
                  <Card key={guide.title} className="border-border hover:shadow-lg transition-shadow cursor-pointer">
                    <CardHeader>
                      <div className="flex items-center gap-3 mb-2">
                        <div className="h-10 w-10 rounded-lg bg-orange-500/10 flex items-center justify-center">
                          <Icon className="h-5 w-5 text-orange-600" />
                        </div>
                      </div>
                      <CardTitle className="text-lg">{guide.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">{guide.description}</p>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        </section>

        {/* Carrier FAQs */}
        <section className="border-b border-border bg-gradient-to-b from-muted/20 via-background to-background px-4 py-20 md:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="mb-12">
              <h2 className="text-4xl font-bold mb-3">Carrier FAQs</h2>
              <p className="text-lg text-muted-foreground">Quick answers to common carrier questions</p>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              {carrierFaqs.map((faq, idx) => (
                <Card key={idx} className="border-border">
                  <CardHeader>
                    <CardTitle className="text-base">{faq.question}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{faq.answer}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Contact Support Section */}
        <section className="border-b border-border px-4 py-20 md:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="rounded-2xl bg-gradient-to-br from-primary via-primary/90 to-primary/80 px-8 py-16 md:px-16 md:py-20 text-center space-y-6 text-primary-foreground">
              <h2 className="text-4xl md:text-5xl font-bold">Can't find what you're looking for?</h2>
              <p className="text-lg text-primary-foreground/90 max-w-2xl mx-auto">
                Our support team is here to help. We typically respond to inquiries within 2 hours during business hours.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row justify-center pt-4">
                <Button asChild size="lg" variant="secondary" className="h-12 px-8">
                  <Link href="mailto:support@movesmart.com">
                    <Mail className="mr-2 h-4 w-4" />
                    Email Support
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="h-12 px-8 bg-primary-foreground/10 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/20">
                  <Link href="tel:+1-800-MOVESMART">
                    <Phone className="mr-2 h-4 w-4" />
                    Call Us
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Additional Resources */}
        <section className="px-4 py-20 md:py-28">
          <div className="mx-auto max-w-6xl">
            <div className="space-y-12">
              <div className="text-center space-y-3">
                <h2 className="text-4xl font-bold">Additional Resources</h2>
                <p className="text-lg text-muted-foreground">Documentation and guides for specific topics</p>
              </div>
              <div className="grid gap-6 md:grid-cols-3">
                <Card className="border-border">
                  <CardHeader>
                    <CardTitle>Documentation</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <ul className="space-y-2 text-sm">
                      <li><Link href="#" className="text-primary hover:underline">API Documentation</Link></li>
                      <li><Link href="#" className="text-primary hover:underline">Integration Guide</Link></li>
                      <li><Link href="#" className="text-primary hover:underline">Webhook Events</Link></li>
                      <li><Link href="#" className="text-primary hover:underline">Error Codes</Link></li>
                    </ul>
                  </CardContent>
                </Card>
                <Card className="border-border">
                  <CardHeader>
                    <CardTitle>Account & Security</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <ul className="space-y-2 text-sm">
                      <li><Link href="#" className="text-primary hover:underline">Reset Password</Link></li>
                      <li><Link href="#" className="text-primary hover:underline">Two-Factor Authentication</Link></li>
                      <li><Link href="#" className="text-primary hover:underline">Privacy Policy</Link></li>
                      <li><Link href="#" className="text-primary hover:underline">Terms of Service</Link></li>
                    </ul>
                  </CardContent>
                </Card>
                <Card className="border-border">
                  <CardHeader>
                    <CardTitle>Platform Updates</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <ul className="space-y-2 text-sm">
                      <li><Link href="#" className="text-primary hover:underline">Release Notes</Link></li>
                      <li><Link href="#" className="text-primary hover:underline">Status Page</Link></li>
                      <li><Link href="#" className="text-primary hover:underline">Roadmap</Link></li>
                      <li><Link href="#" className="text-primary hover:underline">Blog</Link></li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
