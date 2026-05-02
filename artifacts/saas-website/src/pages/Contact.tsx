import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Mail, MapPin, Clock, CheckCircle2, ArrowRight, Linkedin } from "lucide-react";
import { SiX, SiGithub } from "react-icons/si";
import { FadeIn } from "@/components/shared/FadeIn";
import { PageTransition } from "@/components/layout/PageTransition";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const schema = z.object({
  name: z.string().min(2, "Please enter your name"),
  email: z.string().email("Please enter a valid email"),
  subject: z.string().min(1, "Please select a subject"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type FormValues = z.infer<typeof schema>;

const socials = [
  { icon: SiX, label: "X / Twitter", handle: "@flowly_hq", href: "#" },
  { icon: SiGithub, label: "GitHub", handle: "github.com/flowly", href: "#" },
  { icon: Linkedin, label: "LinkedIn", handle: "Flowly", href: "#" },
];

const subjects = [
  { value: "general", label: "General inquiry" },
  { value: "sales", label: "Sales & pricing" },
  { value: "demo", label: "Request a demo" },
  { value: "support", label: "Technical support" },
  { value: "careers", label: "Careers" },
  { value: "press", label: "Press & media" },
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const onSubmit = (_values: FormValues) => {
    setSubmitted(true);
  };

  return (
    <PageTransition>
      {/* Hero */}
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[300px] bg-primary/6 rounded-full blur-3xl" />
        </div>
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <FadeIn>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary mb-6">
              Contact
            </span>
          </FadeIn>
          <FadeIn delay={0.06}>
            <h1 className="text-5xl md:text-6xl font-black tracking-tight text-foreground">
              Let's talk
            </h1>
          </FadeIn>
          <FadeIn delay={0.12}>
            <p className="mt-5 text-xl text-muted-foreground leading-relaxed">
              Questions, demos, feedback, or just want to say hello — we read every message personally.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Content */}
      <section className="pb-32">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12 lg:gap-20">
            {/* Sidebar */}
            <FadeIn direction="right" className="lg:col-span-2">
              <div className="space-y-8">
                {/* Contact info */}
                <div className="p-7 rounded-2xl border border-border bg-card space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Mail className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-1">
                        Email
                      </div>
                      <a
                        href="mailto:hello@flowly.com"
                        className="text-sm font-medium text-foreground hover:text-primary transition-colors"
                        data-testid="link-contact-email"
                      >
                        hello@flowly.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Clock className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-1">
                        Support hours
                      </div>
                      <div className="text-sm font-medium text-foreground">Mon–Fri, 9am–6pm PT</div>
                      <div className="text-xs text-muted-foreground mt-0.5">
                        Pro & Enterprise: 24/7
                      </div>
                    </div>
                  </div>
                </div>

                {/* Map placeholder */}
                <div
                  className="relative w-full h-48 rounded-2xl border border-border bg-muted/40 overflow-hidden flex flex-col items-center justify-center gap-2"
                  data-testid="map-placeholder"
                >
                  <div
                    className="absolute inset-0 opacity-10"
                    style={{
                      backgroundImage:
                        "linear-gradient(hsl(var(--border)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--border)) 1px, transparent 1px)",
                      backgroundSize: "24px 24px",
                    }}
                  />
                  <div className="relative z-10 flex flex-col items-center gap-2">
                    <div className="w-10 h-10 rounded-full bg-primary/15 flex items-center justify-center">
                      <MapPin className="w-5 h-5 text-primary" />
                    </div>
                    <div className="text-sm font-semibold text-foreground">San Francisco, CA</div>
                    <div className="text-xs text-muted-foreground">SoMa District</div>
                  </div>
                </div>

                {/* Socials */}
                <div>
                  <div className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-4">
                    Follow us
                  </div>
                  <div className="space-y-3">
                    {socials.map(({ icon: Icon, label, handle, href }) => (
                      <motion.a
                        key={label}
                        href={href}
                        className="flex items-center gap-3 p-3 rounded-xl border border-border bg-card hover:border-primary/30 hover:bg-muted/30 transition-all group"
                        whileHover={{ x: 3 }}
                        data-testid={`link-social-${label.toLowerCase().replace(/\s/g, "-")}`}
                      >
                        <Icon className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
                        <span className="text-sm font-medium text-muted-foreground group-hover:text-foreground transition-colors">
                          {handle}
                        </span>
                      </motion.a>
                    ))}
                  </div>
                </div>
              </div>
            </FadeIn>

            {/* Form */}
            <FadeIn direction="left" className="lg:col-span-3">
              <div className="p-8 rounded-2xl border border-border bg-card">
                <AnimatePresence mode="wait">
                  {!submitted ? (
                    <motion.div
                      key="form"
                      initial={{ opacity: 1 }}
                      exit={{ opacity: 0, scale: 0.97 }}
                      transition={{ duration: 0.2 }}
                    >
                      <h2 className="text-xl font-bold text-foreground mb-1">Send us a message</h2>
                      <p className="text-sm text-muted-foreground mb-7">
                        We typically respond within one business day.
                      </p>

                      <Form {...form}>
                        <form
                          onSubmit={form.handleSubmit(onSubmit)}
                          className="space-y-5"
                          data-testid="form-contact"
                        >
                          <div className="grid sm:grid-cols-2 gap-5">
                            <FormField
                              control={form.control}
                              name="name"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                                    Name
                                  </FormLabel>
                                  <FormControl>
                                    <Input
                                      placeholder="Your name"
                                      {...field}
                                      data-testid="input-name"
                                    />
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                            <FormField
                              control={form.control}
                              name="email"
                              render={({ field }) => (
                                <FormItem>
                                  <FormLabel className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                                    Email
                                  </FormLabel>
                                  <FormControl>
                                    <Input
                                      placeholder="you@company.com"
                                      type="email"
                                      {...field}
                                      data-testid="input-email"
                                    />
                                  </FormControl>
                                  <FormMessage />
                                </FormItem>
                              )}
                            />
                          </div>

                          <FormField
                            control={form.control}
                            name="subject"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                                  Subject
                                </FormLabel>
                                <Select
                                  onValueChange={field.onChange}
                                  defaultValue={field.value}
                                >
                                  <FormControl>
                                    <SelectTrigger data-testid="select-subject">
                                      <SelectValue placeholder="What can we help with?" />
                                    </SelectTrigger>
                                  </FormControl>
                                  <SelectContent>
                                    {subjects.map(({ value, label }) => (
                                      <SelectItem key={value} value={value}>
                                        {label}
                                      </SelectItem>
                                    ))}
                                  </SelectContent>
                                </Select>
                                <FormMessage />
                              </FormItem>
                            )}
                          />

                          <FormField
                            control={form.control}
                            name="message"
                            render={({ field }) => (
                              <FormItem>
                                <FormLabel className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                                  Message
                                </FormLabel>
                                <FormControl>
                                  <Textarea
                                    placeholder="Tell us how we can help..."
                                    rows={5}
                                    {...field}
                                    data-testid="textarea-message"
                                  />
                                </FormControl>
                                <FormMessage />
                              </FormItem>
                            )}
                          />

                          <motion.button
                            type="submit"
                            className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity"
                            whileHover={{ scale: 1.01 }}
                            whileTap={{ scale: 0.98 }}
                            data-testid="button-submit"
                          >
                            Send message
                            <ArrowRight className="w-4 h-4" />
                          </motion.button>
                        </form>
                      </Form>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.35 }}
                      className="py-16 flex flex-col items-center justify-center text-center gap-4"
                      data-testid="state-success"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", delay: 0.1, duration: 0.5 }}
                        className="w-16 h-16 rounded-full bg-emerald-500/15 flex items-center justify-center"
                      >
                        <CheckCircle2 className="w-8 h-8 text-emerald-500" />
                      </motion.div>
                      <h3 className="text-xl font-bold text-foreground">Message sent!</h3>
                      <p className="text-sm text-muted-foreground max-w-xs">
                        Thanks for reaching out. We'll get back to you within one business day.
                      </p>
                      <motion.button
                        onClick={() => {
                          setSubmitted(false);
                          form.reset();
                        }}
                        className="mt-4 text-sm font-semibold text-primary hover:underline"
                        whileHover={{ scale: 1.02 }}
                        data-testid="button-send-another"
                      >
                        Send another message
                      </motion.button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
