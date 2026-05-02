import { Link } from "wouter";
import { motion } from "framer-motion";
import {
  Zap, GitBranch, Users, BarChart3, Plug, Shield,
  ArrowRight, CheckCircle2,
} from "lucide-react";
import { FadeIn } from "@/components/shared/FadeIn";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { PageTransition } from "@/components/layout/PageTransition";

const featureSections = [
  {
    icon: Zap,
    badge: "Smart Triggers",
    title: "Automation that reacts at the speed of your work",
    desc: "Flowly listens for any event — from a Slack message to a database update — and fires your workflow instantly. No polling. No delays. Just real-time reactions built from a visual interface.",
    bullets: [
      "Webhook, schedule, and event-based triggers",
      "Conditional branching with if/else and switch logic",
      "Retry logic and error handling built-in",
      "Support for 200+ third-party event sources",
    ],
    color: "from-violet-500/10 to-indigo-500/5",
    iconColor: "bg-violet-500/15",
    textColor: "text-violet-600 dark:text-violet-400",
    reversed: false,
  },
  {
    icon: GitBranch,
    badge: "Visual Builder",
    title: "Build complex logic without writing a single line",
    desc: "The Flowly canvas lets you drag, drop, and connect workflow nodes with precision. See your automation run live, inspect each step's output, and iterate in seconds — not hours.",
    bullets: [
      "Infinite canvas with snap-to-grid alignment",
      "Live execution preview with step-by-step tracing",
      "Import/export workflows as reusable templates",
      "Version control with rollback to any past state",
    ],
    color: "from-sky-500/10 to-cyan-500/5",
    iconColor: "bg-sky-500/15",
    textColor: "text-sky-600 dark:text-sky-400",
    reversed: true,
  },
  {
    icon: Users,
    badge: "Team Collaboration",
    title: "Your entire team, building together",
    desc: "Collaboration shouldn't mean chaos. Flowly's permission system gives every role the right level of access, while real-time presence means you always know who's working on what.",
    bullets: [
      "Role-based access: admin, editor, viewer",
      "Real-time co-editing with live cursors",
      "Comments and @mentions on any workflow node",
      "Activity feeds with full change history",
    ],
    color: "from-emerald-500/10 to-green-500/5",
    iconColor: "bg-emerald-500/15",
    textColor: "text-emerald-600 dark:text-emerald-400",
    reversed: false,
  },
  {
    icon: BarChart3,
    badge: "Analytics Dashboard",
    title: "Visibility into every workflow run, always",
    desc: "Stop guessing what's slowing your team down. Flowly's analytics surface bottlenecks, track success rates, and quantify the hours saved — so you can prove ROI to any stakeholder.",
    bullets: [
      "Real-time execution metrics and success rates",
      "Bottleneck detection with step-level timing",
      "Custom dashboards with drag-and-drop widgets",
      "Export reports as CSV or schedule via email",
    ],
    color: "from-orange-500/10 to-amber-500/5",
    iconColor: "bg-orange-500/15",
    textColor: "text-orange-600 dark:text-orange-400",
    reversed: true,
  },
  {
    icon: Plug,
    badge: "Integrations",
    title: "Everything you already use, connected",
    desc: "Flowly ships with 200+ pre-built integrations. And if we don't have yours, our SDK makes building a custom connector as simple as writing a function.",
    bullets: [
      "200+ one-click integrations (Slack, GitHub, Notion...)",
      "REST and GraphQL API support for any HTTP service",
      "Custom connector SDK with TypeScript support",
      "OAuth, API key, and JWT authentication flows",
    ],
    color: "from-pink-500/10 to-rose-500/5",
    iconColor: "bg-pink-500/15",
    textColor: "text-pink-600 dark:text-pink-400",
    reversed: false,
  },
  {
    icon: Shield,
    badge: "Audit Logs",
    title: "Trust starts with transparency",
    desc: "Every workflow run, every edit, every login — Flowly captures it all in a tamper-proof audit trail. Built for teams that need to answer the hard questions during incident reviews.",
    bullets: [
      "Immutable, timestamped audit trail",
      "Filter by user, action type, or time range",
      "Export logs for compliance and legal review",
      "Real-time alerting for anomalous activity",
    ],
    color: "from-slate-500/10 to-zinc-500/5",
    iconColor: "bg-slate-500/15",
    textColor: "text-slate-600 dark:text-slate-400",
    reversed: true,
  },
];

// Illustration placeholder
function FeatureIllustration({ icon: Icon, color, iconColor, textColor }: { icon: typeof Zap; color: string; iconColor: string; textColor: string }) {
  return (
    <div className={`relative w-full h-64 rounded-2xl bg-gradient-to-br ${color} border border-border flex items-center justify-center overflow-hidden`}>
      {/* Abstract grid */}
      <div className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: "radial-gradient(circle, currentColor 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />
      <div className={`w-20 h-20 rounded-2xl ${iconColor} flex items-center justify-center`}>
        <Icon className={`w-10 h-10 ${textColor}`} />
      </div>
      <div className="absolute bottom-6 left-6 right-6 h-2 rounded-full bg-current opacity-10" />
      <div className="absolute bottom-10 left-6 w-2/3 h-2 rounded-full bg-current opacity-6" />
    </div>
  );
}

export default function Features() {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="pt-32 pb-20 text-center relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-primary/6 rounded-full blur-3xl" />
        </div>
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <FadeIn>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary mb-6">
              Features
            </span>
          </FadeIn>
          <FadeIn delay={0.06}>
            <h1 className="text-5xl md:text-6xl font-black tracking-tight text-foreground">
              Built for teams that refuse to settle
            </h1>
          </FadeIn>
          <FadeIn delay={0.12}>
            <p className="mt-6 text-xl text-muted-foreground leading-relaxed">
              Six deeply-integrated capabilities that work together as one platform. Not six tools bolted together — one cohesive product.
            </p>
          </FadeIn>
          <FadeIn delay={0.18}>
            <Link href="/contact" data-testid="button-features-cta">
              <motion.button
                className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                Start for free
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </Link>
          </FadeIn>
        </div>
      </section>

      {/* Feature sections */}
      <section className="pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-24 md:space-y-36">
          {featureSections.map(({ icon, badge, title, desc, bullets, color, iconColor, textColor, reversed }, i) => (
            <div
              key={badge}
              className={`grid lg:grid-cols-2 gap-12 lg:gap-20 items-center ${
                reversed ? "lg:grid-flow-col-dense" : ""
              }`}
              data-testid={`section-feature-${badge.toLowerCase().replace(/\s/g, "-")}`}
            >
              <FadeIn delay={0.05} direction={reversed ? "right" : "left"} className={reversed ? "lg:col-start-2" : ""}>
                <div>
                  <span className={`inline-block text-xs font-bold uppercase tracking-widest mb-3 ${textColor}`}>
                    {badge}
                  </span>
                  <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground mb-4 leading-snug">
                    {title}
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-8">{desc}</p>
                  <ul className="space-y-3">
                    {bullets.map((b) => (
                      <li key={b} className="flex items-start gap-3 text-sm">
                        <CheckCircle2 className={`w-4 h-4 flex-shrink-0 mt-0.5 ${textColor}`} />
                        <span className="text-foreground">{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>

              <FadeIn delay={0.1} direction={reversed ? "left" : "right"} className={reversed ? "lg:col-start-1 lg:row-start-1" : ""}>
                <FeatureIllustration icon={icon} color={color} iconColor={iconColor} textColor={textColor} />
              </FadeIn>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-muted/30">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <SectionHeader
            title="See it all in action"
            subtitle="Book a 20-minute demo and we'll walk you through every feature. No sales pressure, just the product."
          />
          <FadeIn>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link href="/contact" data-testid="button-features-demo">
                <motion.button
                  className="px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  Book a demo
                </motion.button>
              </Link>
              <Link href="/pricing" data-testid="link-features-pricing">
                <motion.button
                  className="px-6 py-3 rounded-xl border border-border font-semibold text-sm hover:bg-muted transition-colors"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  View pricing
                </motion.button>
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>
    </PageTransition>
  );
}
