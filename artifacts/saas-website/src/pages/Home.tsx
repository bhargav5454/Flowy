import { Link } from "wouter";
import { motion } from "framer-motion";
import {
  Zap, ArrowRight, Sparkles, BarChart3, Users, GitBranch,
  Shield, Plug, CheckCircle2, Star, ChevronRight,
} from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/shared/FadeIn";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { PageTransition } from "@/components/layout/PageTransition";

const features = [
  { icon: Zap, title: "Smart Triggers", desc: "Event-driven automation that reacts instantly to any change across your stack." },
  { icon: GitBranch, title: "Visual Builder", desc: "Drag-and-drop workflow editor with conditional branching and live preview." },
  { icon: Users, title: "Team Collaboration", desc: "Real-time co-editing with role-based permissions and activity feeds." },
  { icon: BarChart3, title: "Analytics Dashboard", desc: "Deep insights into workflow performance, bottlenecks, and ROI metrics." },
  { icon: Plug, title: "API Integrations", desc: "Connect 200+ tools with one click or build custom connectors in minutes." },
  { icon: Shield, title: "Audit Logs", desc: "Full tamper-proof audit trail for every workflow run and team action." },
];

const steps = [
  {
    num: "01",
    title: "Connect your tools",
    desc: "Link your existing apps — Slack, GitHub, Notion, Salesforce — in seconds. No code required.",
  },
  {
    num: "02",
    title: "Build your workflow",
    desc: "Use our visual builder to define triggers, conditions, and actions. See it run in real time.",
  },
  {
    num: "03",
    title: "Automate and scale",
    desc: "Deploy with one click. Monitor everything from a single dashboard. Scale without limits.",
  },
];

const testimonials = [
  {
    initials: "SL",
    color: "bg-violet-500",
    name: "Sarah Lin",
    role: "Head of Engineering, Pulse",
    quote: "Flowly replaced three different automation tools we were paying for. Our team ships 40% faster and the workflows just work.",
  },
  {
    initials: "MK",
    color: "bg-sky-500",
    name: "Marcus Kim",
    role: "CTO, Meridian Labs",
    quote: "The visual builder is something else. I built our entire onboarding pipeline in an afternoon. The audit logs alone are worth the subscription.",
  },
  {
    initials: "AO",
    color: "bg-emerald-500",
    name: "Amara Osei",
    role: "Product Lead, Crest",
    quote: "We automate over 2,000 tasks a day with Flowly. It's become the connective tissue of our entire operation.",
  },
];

const pricingPlans = [
  { name: "Free", price: "$0", desc: "For individuals and small experiments.", features: ["5 workflows", "1 team member", "100 runs/month", "Community support"], cta: "Start free", highlighted: false },
  { name: "Pro", price: "$29", desc: "For teams that move fast and need reliability.", features: ["Unlimited workflows", "10 team members", "50k runs/month", "Priority support", "Analytics"], cta: "Start free trial", highlighted: true },
  { name: "Enterprise", price: "Custom", desc: "For orgs that need everything, secured.", features: ["Unlimited everything", "SSO & SCIM", "Dedicated SLA", "Dedicated support", "Custom contracts"], cta: "Contact sales", highlighted: false },
];

const logos = ["Acme Corp", "Meridian", "Pulse HQ", "Crest", "Luminary", "Orbit"];

// Animated workflow mockup
function WorkflowMockup() {
  return (
    <motion.div
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      className="relative w-full max-w-lg mx-auto"
    >
      <div className="bg-card rounded-2xl border border-border shadow-2xl p-6 space-y-4">
        {/* Header bar */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-red-400" />
            <div className="w-3 h-3 rounded-full bg-yellow-400" />
            <div className="w-3 h-3 rounded-full bg-green-400" />
          </div>
          <div className="h-4 w-24 rounded bg-muted" />
          <div className="h-6 w-16 rounded-full bg-primary/20 flex items-center justify-center">
            <span className="text-[10px] font-semibold text-primary">LIVE</span>
          </div>
        </div>

        {/* Nodes */}
        <div className="space-y-3 pt-2">
          {[
            { label: "GitHub PR merged", color: "bg-emerald-500", w: "w-32" },
            { label: "Run test suite", color: "bg-sky-500", w: "w-28" },
            { label: "Deploy to staging", color: "bg-violet-500", w: "w-36" },
            { label: "Notify team on Slack", color: "bg-orange-400", w: "w-40" },
          ].map((node, i) => (
            <motion.div
              key={node.label}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 + i * 0.12, duration: 0.45 }}
              className="flex items-center gap-3"
            >
              <div className={`w-2 h-2 rounded-full ${node.color} flex-shrink-0`} />
              <div className="flex-1 h-8 rounded-lg bg-muted flex items-center px-3 gap-2">
                <div className={`h-1.5 rounded-full ${node.color} ${node.w}`} />
              </div>
              <motion.div
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ duration: 2, delay: i * 0.5, repeat: Infinity }}
                className="w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center flex-shrink-0"
              >
                <CheckCircle2 className="w-3 h-3 text-green-500" strokeWidth={2.5} />
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Footer stats */}
        <div className="flex items-center gap-4 pt-2 border-t border-border">
          {[
            { label: "Runs today", value: "2,841" },
            { label: "Success rate", value: "99.8%" },
            { label: "Avg time", value: "1.2s" },
          ].map((stat) => (
            <div key={stat.label} className="flex-1 text-center">
              <div className="text-sm font-bold text-foreground">{stat.value}</div>
              <div className="text-[10px] text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Decorative glow */}
      <div className="absolute -inset-4 bg-primary/5 rounded-3xl -z-10 blur-2xl" />
    </motion.div>
  );
}

export default function Home() {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center pt-24 pb-20 overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-primary/8 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-violet-400/6 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Text */}
            <div>
              <FadeIn>
                <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 border border-primary/20 px-4 py-1.5 text-xs font-semibold text-primary mb-6">
                  <Sparkles className="w-3.5 h-3.5" />
                  Now with AI-powered suggestions
                </div>
              </FadeIn>

              <FadeIn delay={0.06}>
                <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black tracking-tight text-foreground leading-[1.05]">
                  Automate the work.{" "}
                  <span className="text-primary">Keep the soul.</span>
                </h1>
              </FadeIn>

              <FadeIn delay={0.12}>
                <p className="mt-6 text-xl text-muted-foreground leading-relaxed max-w-lg">
                  Flowly connects your tools, automates your workflows, and gives your team the freedom to focus on work that actually matters.
                </p>
              </FadeIn>

              <FadeIn delay={0.18}>
                <div className="mt-10 flex flex-wrap items-center gap-4">
                  <Link href="/contact" data-testid="button-hero-cta">
                    <motion.button
                      className="flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity"
                      whileHover={{ scale: 1.03, y: -1 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      Start for free
                      <ArrowRight className="w-4 h-4" />
                    </motion.button>
                  </Link>
                  <Link href="/features" data-testid="button-hero-secondary">
                    <motion.button
                      className="flex items-center gap-2 px-6 py-3 rounded-xl border border-border text-foreground font-semibold text-sm hover:bg-muted transition-colors"
                      whileHover={{ scale: 1.03, y: -1 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      See features
                      <ChevronRight className="w-4 h-4" />
                    </motion.button>
                  </Link>
                </div>
              </FadeIn>

              <FadeIn delay={0.24}>
                <div className="mt-10 flex items-center gap-4">
                  <div className="flex -space-x-2">
                    {["bg-violet-500", "bg-sky-500", "bg-emerald-500", "bg-orange-500"].map(
                      (color, i) => (
                        <div
                          key={i}
                          className={`w-8 h-8 rounded-full ${color} border-2 border-background flex items-center justify-center`}
                        >
                          <span className="text-[9px] font-bold text-white">
                            {String.fromCharCode(65 + i)}
                          </span>
                        </div>
                      )
                    )}
                  </div>
                  <div>
                    <div className="flex items-center gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Loved by 50,000+ teams worldwide
                    </p>
                  </div>
                </div>
              </FadeIn>
            </div>

            {/* Mockup */}
            <FadeIn delay={0.15} direction="left">
              <WorkflowMockup />
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Logo strip */}
      <section className="py-12 border-y border-border bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <p className="text-center text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-8">
              Trusted by teams at
            </p>
          </FadeIn>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12">
            {logos.map((name, i) => (
              <FadeIn key={name} delay={i * 0.05}>
                <span className="text-lg font-bold text-muted-foreground/50 tracking-tight">
                  {name}
                </span>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Features"
            title={<>Everything your team needs to<br className="hidden sm:block" /> move faster</>}
            subtitle="Six powerful capabilities, one cohesive platform. No duct tape required."
          />
          <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map(({ icon: Icon, title, desc }) => (
              <StaggerItem key={title}>
                <motion.div
                  className="p-6 rounded-2xl border border-border bg-card hover:border-primary/30 hover:shadow-lg transition-all duration-300 cursor-default group"
                  whileHover={{ scale: 1.02, y: -3 }}
                  data-testid={`card-feature-${title.toLowerCase().replace(/\s/g, "-")}`}
                >
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/15 transition-colors">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-base font-semibold text-foreground mb-2">{title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 md:py-32 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="How it works"
            title="Up and running in three steps"
            subtitle="No lengthy setup. No consultants. Just connect, build, and ship."
          />
          <div className="grid md:grid-cols-3 gap-8 mt-4">
            {steps.map(({ num, title, desc }, i) => (
              <FadeIn key={num} delay={i * 0.1}>
                <div className="relative p-8 rounded-2xl bg-card border border-border">
                  <div className="text-6xl font-black text-primary/10 leading-none mb-4 select-none">
                    {num}
                  </div>
                  <h3 className="text-lg font-semibold text-foreground mb-2">{title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
                  {i < 2 && (
                    <div className="hidden md:block absolute top-1/2 -right-4 -translate-y-1/2 z-10">
                      <ArrowRight className="w-6 h-6 text-muted-foreground/40" />
                    </div>
                  )}
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Testimonials"
            title="Teams that switched, never looked back"
          />
          <StaggerContainer className="grid md:grid-cols-3 gap-6">
            {testimonials.map(({ initials, color, name, role, quote }) => (
              <StaggerItem key={name}>
                <motion.div
                  className="p-7 rounded-2xl border border-border bg-card h-full flex flex-col"
                  whileHover={{ scale: 1.02, y: -3, shadow: "lg" }}
                  transition={{ duration: 0.2 }}
                  data-testid={`card-testimonial-${name.toLowerCase().replace(/\s/g, "-")}`}
                >
                  <div className="flex items-center gap-0.5 mb-5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <p className="text-sm text-foreground leading-relaxed flex-1 italic">
                    &ldquo;{quote}&rdquo;
                  </p>
                  <div className="flex items-center gap-3 mt-6 pt-5 border-t border-border">
                    <div className={`w-9 h-9 rounded-full ${color} flex items-center justify-center flex-shrink-0`}>
                      <span className="text-xs font-bold text-white">{initials}</span>
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-foreground">{name}</div>
                      <div className="text-xs text-muted-foreground">{role}</div>
                    </div>
                  </div>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Pricing preview */}
      <section className="py-24 md:py-32 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Pricing"
            title="Straightforward pricing"
            subtitle="Start free. Scale when you're ready. No hidden fees."
          />
          <StaggerContainer className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {pricingPlans.map(({ name, price, desc, features, cta, highlighted }) => (
              <StaggerItem key={name}>
                <motion.div
                  className={`p-7 rounded-2xl border h-full flex flex-col ${
                    highlighted
                      ? "border-primary bg-primary text-primary-foreground shadow-xl"
                      : "border-border bg-card"
                  }`}
                  whileHover={{ scale: 1.03, y: -4 }}
                  transition={{ duration: 0.2 }}
                  data-testid={`card-pricing-${name.toLowerCase()}`}
                >
                  {highlighted && (
                    <div className="text-[10px] font-bold uppercase tracking-widest bg-white/20 text-white rounded-full px-3 py-1 w-fit mb-4">
                      Recommended
                    </div>
                  )}
                  <div className="text-sm font-semibold mb-1 opacity-80">{name}</div>
                  <div className="text-3xl font-black mb-1">{price}<span className="text-base font-normal opacity-60">{price !== "Custom" ? "/mo" : ""}</span></div>
                  <p className={`text-xs mb-6 ${highlighted ? "text-white/70" : "text-muted-foreground"}`}>{desc}</p>
                  <ul className="space-y-2.5 mb-8 flex-1">
                    {features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm">
                        <CheckCircle2 className={`w-4 h-4 flex-shrink-0 ${highlighted ? "text-white/80" : "text-primary"}`} />
                        <span className={highlighted ? "text-white/90" : "text-foreground"}>
                          {f}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <Link href="/pricing" data-testid={`button-pricing-${name.toLowerCase()}`}>
                    <motion.button
                      className={`w-full py-2.5 rounded-xl text-sm font-semibold transition-all ${
                        highlighted
                          ? "bg-white text-primary hover:bg-white/90"
                          : "border border-border hover:bg-muted"
                      }`}
                      whileTap={{ scale: 0.97 }}
                    >
                      {cta}
                    </motion.button>
                  </Link>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <FadeIn delay={0.2} className="text-center mt-10">
            <Link href="/pricing" data-testid="link-pricing-full">
              <motion.span
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline cursor-pointer"
                whileHover={{ x: 3 }}
              >
                View full pricing details
                <ArrowRight className="w-4 h-4" />
              </motion.span>
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="relative rounded-3xl bg-primary overflow-hidden px-8 py-16 md:py-24 text-center">
              <div className="absolute inset-0 bg-gradient-to-br from-violet-600 to-indigo-700 opacity-90" />
              <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
              <div className="relative z-10">
                <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">
                  Ready to automate your workflow?
                </h2>
                <p className="mt-4 text-lg text-white/70 max-w-xl mx-auto">
                  Join 50,000+ teams already using Flowly. Set up your first automation in under 5 minutes.
                </p>
                <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                  <Link href="/contact" data-testid="button-cta-banner">
                    <motion.button
                      className="px-7 py-3.5 rounded-xl bg-white text-primary font-bold text-sm hover:bg-white/90 transition-colors"
                      whileHover={{ scale: 1.04, y: -2 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      Start for free — no card needed
                    </motion.button>
                  </Link>
                  <Link href="/features" data-testid="button-cta-features">
                    <motion.button
                      className="px-7 py-3.5 rounded-xl border border-white/30 text-white font-semibold text-sm hover:bg-white/10 transition-colors"
                      whileHover={{ scale: 1.04, y: -2 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      Explore features
                    </motion.button>
                  </Link>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </PageTransition>
  );
}
