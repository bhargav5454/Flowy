import { Link } from "wouter";
import { motion } from "framer-motion";
import { ArrowRight, Zap, Eye, Wrench, Heart } from "lucide-react";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/shared/FadeIn";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { PageTransition } from "@/components/layout/PageTransition";

const values = [
  {
    icon: Zap,
    title: "Speed",
    desc: "We ship fast, iterate faster, and believe that good ideas compound over time. Slowness is a choice — we refuse it.",
    color: "bg-violet-500/10",
    iconColor: "text-violet-500",
  },
  {
    icon: Eye,
    title: "Transparency",
    desc: "No black boxes in our product or our company. We share what's working, what isn't, and what comes next. Always.",
    color: "bg-sky-500/10",
    iconColor: "text-sky-500",
  },
  {
    icon: Wrench,
    title: "Craftsmanship",
    desc: "Details matter. Every pixel, every API response, every error message deserves intention. We sweat the small stuff.",
    color: "bg-emerald-500/10",
    iconColor: "text-emerald-500",
  },
  {
    icon: Heart,
    title: "Customer obsession",
    desc: "We build for the people who trust us with their workflows. Their success is the only metric that matters to us.",
    color: "bg-rose-500/10",
    iconColor: "text-rose-500",
  },
];

const team = [
  { initials: "AK", name: "Aisha Kim", role: "Co-founder & CEO", bio: "Former eng lead at Stripe. Built payment infrastructure at scale before founding Flowly.", color: "bg-violet-500" },
  { initials: "JP", name: "Jordan Park", role: "Co-founder & CTO", bio: "Ex-Google SRE. Obsessed with systems that don't break. Runs half-marathons on the weekends.", color: "bg-sky-500" },
  { initials: "ML", name: "Maya Levi", role: "Head of Design", bio: "Previously at Linear and Figma. Believes that great software is indistinguishable from great design.", color: "bg-emerald-500" },
  { initials: "RT", name: "Ravi Thakur", role: "Head of Growth", bio: "Scaled three B2B SaaS products from 0 to $10M ARR. Obsesses over the onboarding funnel.", color: "bg-orange-500" },
  { initials: "SN", name: "Sofia Novak", role: "Engineering Lead", bio: "10+ years in distributed systems. Makes impossibly hard infrastructure problems look routine.", color: "bg-pink-500" },
  { initials: "DO", name: "Daniel Obi", role: "Head of Customer Success", bio: "Former head of support at Intercom. Knows that great support is a competitive moat.", color: "bg-teal-500" },
];

const milestones = [
  { year: "2021", title: "Founded", desc: "Aisha and Jordan quit their jobs, rented a desk in SoMa, and started building." },
  { year: "2022", title: "First 1,000 users", desc: "Six months after launch, 1,000 teams were running workflows on Flowly every day." },
  { year: "2023 Q1", title: "Series A", desc: "Raised $8M led by Benchmark. Hired our first 10 team members across eng and design." },
  { year: "2023 Q4", title: "50,000 teams", desc: "Hit 50k active teams and crossed $3M ARR. Launched our enterprise tier." },
  { year: "2024", title: "Global expansion", desc: "Opened offices in London and Singapore. Now serving teams in 60+ countries." },
];

export default function About() {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full -translate-y-1/4 translate-x-1/4 blur-3xl" />
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary mb-6">
              About Flowly
            </span>
          </FadeIn>
          <FadeIn delay={0.06}>
            <h1 className="text-5xl md:text-6xl font-black tracking-tight text-foreground leading-tight">
              We exist to give time back to the people who build things.
            </h1>
          </FadeIn>
          <FadeIn delay={0.12}>
            <p className="mt-8 text-xl text-muted-foreground leading-relaxed max-w-2xl">
              Flowly was born from frustration. Our founders spent years watching smart teams waste hours on repetitive tasks that should have been automated. So they built the tool they wished existed.
            </p>
          </FadeIn>
          <FadeIn delay={0.18}>
            <div className="mt-10 grid grid-cols-3 gap-6 max-w-lg">
              {[
                { value: "50k+", label: "Teams" },
                { value: "99.9%", label: "Uptime" },
                { value: "60+", label: "Countries" },
              ].map(({ value, label }) => (
                <div key={label} className="text-center p-4 rounded-xl bg-muted/50 border border-border">
                  <div className="text-3xl font-black text-primary">{value}</div>
                  <div className="text-xs text-muted-foreground mt-1 font-medium">{label}</div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Mission / pull quote */}
      <section className="py-24 bg-muted/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="relative pl-8 border-l-4 border-primary">
              <blockquote className="text-3xl md:text-4xl font-bold text-foreground leading-snug">
                "Automation should amplify human creativity — not replace it. The best workflows are invisible. They just make people feel like they have superpowers."
              </blockquote>
              <div className="mt-6 flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-violet-500 flex items-center justify-center">
                  <span className="text-xs font-bold text-white">AK</span>
                </div>
                <div>
                  <div className="text-sm font-semibold text-foreground">Aisha Kim</div>
                  <div className="text-xs text-muted-foreground">Co-founder & CEO, Flowly</div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Values */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Our values"
            title="What we stand for"
            subtitle="Four principles that guide every decision we make — from product to hiring."
          />
          <StaggerContainer className="grid sm:grid-cols-2 gap-6">
            {values.map(({ icon: Icon, title, desc, color, iconColor }) => (
              <StaggerItem key={title}>
                <motion.div
                  className="p-7 rounded-2xl border border-border bg-card"
                  whileHover={{ scale: 1.02, y: -3 }}
                  transition={{ duration: 0.2 }}
                  data-testid={`card-value-${title.toLowerCase()}`}
                >
                  <div className={`w-10 h-10 rounded-xl ${color} flex items-center justify-center mb-5`}>
                    <Icon className={`w-5 h-5 ${iconColor}`} />
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-2">{title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{desc}</p>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="The team"
            title="Meet the people behind Flowly"
            subtitle="A small team with a big bias toward action. We hire people who care about craft."
          />
          <StaggerContainer className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {team.map(({ initials, name, role, bio, color }) => (
              <StaggerItem key={name}>
                <motion.div
                  className="p-6 rounded-2xl border border-border bg-card"
                  whileHover={{ scale: 1.02, y: -3 }}
                  transition={{ duration: 0.2 }}
                  data-testid={`card-team-${name.toLowerCase().replace(/\s/g, "-")}`}
                >
                  <div className={`w-12 h-12 rounded-full ${color} flex items-center justify-center mb-4`}>
                    <span className="text-sm font-bold text-white">{initials}</span>
                  </div>
                  <div className="text-base font-semibold text-foreground">{name}</div>
                  <div className="text-xs font-medium text-primary mt-0.5 mb-3">{role}</div>
                  <p className="text-sm text-muted-foreground leading-relaxed">{bio}</p>
                </motion.div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader badge="Timeline" title="How we got here" />
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-4 top-2 bottom-2 w-px bg-border" />
            <div className="space-y-8">
              {milestones.map(({ year, title, desc }, i) => (
                <FadeIn key={year} delay={i * 0.08}>
                  <div className="pl-12 relative">
                    <div className="absolute left-0 top-1.5 w-8 h-8 rounded-full bg-primary/10 border-2 border-primary flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-primary" />
                    </div>
                    <div className="text-xs font-bold text-primary uppercase tracking-widest mb-1">
                      {year}
                    </div>
                    <div className="text-base font-semibold text-foreground mb-1">{title}</div>
                    <div className="text-sm text-muted-foreground leading-relaxed">{desc}</div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-muted/30">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-foreground">
              We're hiring
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              We're a small team and plan to stay that way. But we're always looking for exceptional people who care deeply about craft and customers.
            </p>
            <Link href="/contact" data-testid="button-about-careers">
              <motion.button
                className="mt-8 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
              >
                Get in touch
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </Link>
          </FadeIn>
        </div>
      </section>
    </PageTransition>
  );
}
