import { useState } from "react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, X, ArrowRight } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/shared/FadeIn";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { PageTransition } from "@/components/layout/PageTransition";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const plans = [
  {
    name: "Free",
    monthlyPrice: 0,
    yearlyPrice: 0,
    desc: "For individuals exploring automation for the first time.",
    features: [
      { text: "5 active workflows", included: true },
      { text: "1 team member", included: true },
      { text: "100 workflow runs/month", included: true },
      { text: "Community support", included: true },
      { text: "Basic integrations (10)", included: true },
      { text: "Advanced analytics", included: false },
      { text: "Priority support", included: false },
      { text: "Custom integrations", included: false },
      { text: "SSO / SAML", included: false },
    ],
    cta: "Get started free",
    highlighted: false,
    badge: null,
  },
  {
    name: "Pro",
    monthlyPrice: 29,
    yearlyPrice: 23,
    desc: "For high-growth teams that need unlimited power and real support.",
    features: [
      { text: "Unlimited workflows", included: true },
      { text: "Up to 10 team members", included: true },
      { text: "50,000 workflow runs/month", included: true },
      { text: "Priority support (< 4hr SLA)", included: true },
      { text: "200+ integrations", included: true },
      { text: "Advanced analytics", included: true },
      { text: "Version history (90 days)", included: true },
      { text: "Custom integrations", included: false },
      { text: "SSO / SAML", included: false },
    ],
    cta: "Start 14-day free trial",
    highlighted: true,
    badge: "Most popular",
  },
  {
    name: "Enterprise",
    monthlyPrice: null,
    yearlyPrice: null,
    desc: "For orgs that need compliance, security, and scale without compromise.",
    features: [
      { text: "Unlimited everything", included: true },
      { text: "Unlimited team members", included: true },
      { text: "Unlimited workflow runs", included: true },
      { text: "Dedicated SLA (< 1hr)", included: true },
      { text: "Dedicated success manager", included: true },
      { text: "Advanced analytics + exports", included: true },
      { text: "Unlimited version history", included: true },
      { text: "Custom integrations", included: true },
      { text: "SSO / SAML / SCIM", included: true },
    ],
    cta: "Contact sales",
    highlighted: false,
    badge: null,
  },
];

const faqs = [
  {
    q: "Can I switch plans at any time?",
    a: "Yes — you can upgrade or downgrade at any point. Upgrades take effect immediately. Downgrades apply at the end of your current billing cycle.",
  },
  {
    q: "What counts as a 'workflow run'?",
    a: "A workflow run is one complete execution of a workflow from trigger to final action. Partial or failed runs that don't reach the first step are not counted.",
  },
  {
    q: "Is there a free trial on the Pro plan?",
    a: "Yes — every Pro plan comes with a 14-day free trial, no credit card required. You get full access to every Pro feature from day one.",
  },
  {
    q: "Do you offer discounts for nonprofits or startups?",
    a: "We do. Nonprofits receive 40% off any plan. Qualifying early-stage startups (pre-Series A, under 20 employees) can apply for our Founders Program for 6 months free on Pro.",
  },
  {
    q: "How does billing work for yearly plans?",
    a: "Yearly plans are billed as a single annual payment upfront. You'll save 20% compared to monthly billing, and your price is locked in for the full year.",
  },
];

export default function Pricing() {
  const [yearly, setYearly] = useState(false);

  return (
    <PageTransition>
      {/* Hero */}
      <section className="pt-32 pb-16 text-center relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-primary/6 rounded-full blur-3xl" />
        </div>
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <FadeIn>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary mb-6">
              Pricing
            </span>
          </FadeIn>
          <FadeIn delay={0.06}>
            <h1 className="text-5xl md:text-6xl font-black tracking-tight text-foreground">
              Honest pricing. Always.
            </h1>
          </FadeIn>
          <FadeIn delay={0.12}>
            <p className="mt-5 text-xl text-muted-foreground leading-relaxed">
              Start free and grow at your own pace. No gotchas, no surprise overages.
            </p>
          </FadeIn>

          {/* Toggle */}
          <FadeIn delay={0.18}>
            <div className="mt-10 inline-flex items-center gap-4 bg-muted rounded-full p-1.5">
              <motion.button
                onClick={() => setYearly(false)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${
                  !yearly
                    ? "bg-background text-foreground shadow-sm"
                    : "text-muted-foreground"
                }`}
                whileTap={{ scale: 0.96 }}
                data-testid="button-billing-monthly"
              >
                Monthly
              </motion.button>
              <motion.button
                onClick={() => setYearly(true)}
                className={`relative px-5 py-2 rounded-full text-sm font-semibold transition-all flex items-center gap-2 ${
                  yearly
                    ? "bg-background text-foreground shadow-sm"
                    : "text-muted-foreground"
                }`}
                whileTap={{ scale: 0.96 }}
                data-testid="button-billing-yearly"
              >
                Yearly
                <span className="text-[10px] font-bold bg-emerald-500 text-white px-1.5 py-0.5 rounded-full">
                  Save 20%
                </span>
              </motion.button>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Plans */}
      <section className="pb-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <StaggerContainer className="grid md:grid-cols-3 gap-6">
            {plans.map(({ name, monthlyPrice, yearlyPrice, desc, features, cta, highlighted, badge }) => {
              const price = yearly ? yearlyPrice : monthlyPrice;
              return (
                <StaggerItem key={name}>
                  <motion.div
                    className={`relative p-7 rounded-2xl border h-full flex flex-col ${
                      highlighted
                        ? "border-primary bg-primary text-primary-foreground shadow-2xl scale-[1.02]"
                        : "border-border bg-card"
                    }`}
                    whileHover={!highlighted ? { scale: 1.02, y: -3 } : {}}
                    transition={{ duration: 0.2 }}
                    data-testid={`card-plan-${name.toLowerCase()}`}
                  >
                    {badge && (
                      <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                        <span className="bg-primary text-primary-foreground text-[10px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-full shadow-lg whitespace-nowrap">
                          {badge}
                        </span>
                      </div>
                    )}

                    <div className={`text-sm font-semibold mb-2 ${highlighted ? "text-white/80" : "text-muted-foreground"}`}>
                      {name}
                    </div>

                    <div className="mb-3">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={String(yearly)}
                          initial={{ opacity: 0, y: -8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          transition={{ duration: 0.2 }}
                        >
                          {price !== null ? (
                            <span className="text-4xl font-black">
                              ${price}
                              <span className={`text-base font-normal ${highlighted ? "text-white/60" : "text-muted-foreground"}`}>
                                /mo
                              </span>
                            </span>
                          ) : (
                            <span className="text-4xl font-black">Custom</span>
                          )}
                        </motion.div>
                      </AnimatePresence>
                    </div>

                    <p className={`text-sm leading-relaxed mb-6 ${highlighted ? "text-white/70" : "text-muted-foreground"}`}>
                      {desc}
                    </p>

                    <ul className="space-y-2.5 mb-8 flex-1">
                      {features.map(({ text, included }) => (
                        <li key={text} className="flex items-start gap-2.5 text-sm">
                          {included ? (
                            <CheckCircle2 className={`w-4 h-4 flex-shrink-0 mt-0.5 ${highlighted ? "text-white/80" : "text-primary"}`} />
                          ) : (
                            <X className="w-4 h-4 flex-shrink-0 mt-0.5 text-muted-foreground/40" />
                          )}
                          <span className={`${!included ? "text-muted-foreground/50 line-through" : highlighted ? "text-white/90" : "text-foreground"}`}>
                            {text}
                          </span>
                        </li>
                      ))}
                    </ul>

                    <Link href="/contact" data-testid={`button-plan-${name.toLowerCase()}`}>
                      <motion.button
                        className={`w-full py-2.5 rounded-xl text-sm font-semibold transition-all flex items-center justify-center gap-2 ${
                          highlighted
                            ? "bg-white text-primary hover:bg-white/90"
                            : "border border-border hover:bg-muted text-foreground"
                        }`}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.97 }}
                      >
                        {cta}
                        <ArrowRight className="w-3.5 h-3.5" />
                      </motion.button>
                    </Link>
                  </motion.div>
                </StaggerItem>
              );
            })}
          </StaggerContainer>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-muted/30">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <SectionHeader
            badge="FAQ"
            title="Common questions, answered"
          />
          <FadeIn>
            <Accordion type="single" collapsible className="space-y-3">
              {faqs.map(({ q, a }, i) => (
                <AccordionItem
                  key={i}
                  value={`item-${i}`}
                  className="bg-card border border-border rounded-xl px-5 data-[state=open]:border-primary/30"
                  data-testid={`accordion-faq-${i}`}
                >
                  <AccordionTrigger className="text-sm font-semibold text-foreground hover:no-underline py-4">
                    {q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-muted-foreground leading-relaxed pb-4">
                    {a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </FadeIn>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
              Still have questions?
            </h2>
            <p className="mt-4 text-muted-foreground">
              Our team is happy to walk you through the right plan for your team's needs.
            </p>
            <Link href="/contact" data-testid="button-pricing-contact">
              <motion.button
                className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                Talk to us
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </Link>
          </FadeIn>
        </div>
      </section>
    </PageTransition>
  );
}
