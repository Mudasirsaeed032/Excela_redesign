import React from "react";
import { motion } from "framer-motion";
import { Zap, Users, TrendingUp, Handshake } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

// Brand palette
const COLORS = {
  primary: "#00994C",
  dark: "#023825",
  light: "#48B449",
  accent: "#ADCF36",
  highlight: "#FFE900",
};

const Section = ({ id, className = "", children }) => (
  <section id={id} className={`relative w-full ${className}`}>{children}</section>
);

const Container = ({ className = "", children }) => (
  <div className={`mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>
);

const Badge = ({ children }) => (
  <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-white backdrop-blur">
    {children}
  </span>
);

const ValueCard = ({ icon: Icon, title, desc, delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.6, delay }}
  >
    <Card className="group h-full rounded-2xl border-0 shadow-xl ring-1 ring-black/5 transition hover:-translate-y-1 hover:shadow-2xl">
      <CardContent className="p-6">
        <div className="mb-4 inline-flex rounded-xl bg-gradient-to-br from-[var(--execla-primary)] to-[var(--execla-highlight)] p-3 text-[var(--execla-dark)] shadow-sm">
          <Icon className="h-6 w-6" />
        </div>
        <h3 className="mb-2 font-display text-xl font-extrabold text-[var(--execla-dark)]">
          {title}
        </h3>
        <p className="text-sm leading-relaxed text-[var(--execla-dark)]/80">{desc}</p>
      </CardContent>
    </Card>
  </motion.div>
);

const Logo = ({ className = "h-8 w-auto" }) => (
  <div className={`flex items-center gap-3 ${className}`}>
    {/* Abstract "e" mark with four accelerating segments */}
    <svg width="36" height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="36" y2="36" gradientUnits="userSpaceOnUse">
          <stop stopColor={COLORS.primary} />
          <stop offset="1" stopColor={COLORS.highlight} />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="32" height="32" rx="9" fill="url(#g)" />
      {/* stylized e */}
      <path d="M10 18c0-4.418 3.582-8 8-8 3.314 0 6 2.686 6 6h-9" stroke={COLORS.dark} strokeWidth="2.5" strokeLinecap="round" />
      {/* four accelerating segments */}
      <path d="M15 22h12" stroke={COLORS.dark} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M15 25h9" stroke={COLORS.dark} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M15 28h6" stroke={COLORS.dark} strokeWidth="2.5" strokeLinecap="round" />
      <path d="M15 19h15" stroke={COLORS.dark} strokeWidth="2.5" strokeLinecap="round" />
    </svg>
    <span className="font-display text-2xl font-extrabold tracking-tight text-[var(--execla-dark)]">
      Execla
    </span>
  </div>
);

export default function ExeclaLandingPage() {
  return (
    <div className="min-h-screen scroll-smooth [--execla-primary:#00994C] [--execla-dark:#023825] [--execla-light:#48B449] [--execla-accent:#ADCF36] [--execla-highlight:#FFE900]">
      {/* Head fonts */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link
        href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500&family=SUSE:wght@800&display=swap"
        rel="stylesheet"
      />
      <style>{`
        .font-display{font-family: 'SUSE', system-ui, -apple-system, Segoe UI, Roboto, 'Helvetica Neue', Arial, 'Noto Sans', 'Apple Color Emoji','Segoe UI Emoji', 'Segoe UI Symbol';}
        .font-body{font-family: 'Montserrat', ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, 'Helvetica Neue', Arial, 'Noto Sans';}
      `}</style>

      {/* NAVBAR */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-white/70 backdrop-blur">
        <Container className="flex h-16 items-center justify-between">
          <Logo />
          <nav className="hidden items-center gap-8 text-sm text-[var(--execla-dark)]/80 md:flex">
            <a href="#about" className="hover:text-[var(--execla-dark)] transition">About</a>
            <a href="#why" className="hover:text-[var(--execla-dark)] transition">Why Execla</a>
            <a href="#brand" className="hover:text-[var(--execla-dark)] transition">Brand</a>
            <a href="#contact" className="hover:text-[var(--execla-dark)] transition">Contact</a>
          </nav>
          <Button className="rounded-full bg-[var(--execla-dark)] px-5 text-white transition hover:brightness-110">
            Partner With Us
          </Button>
        </Container>
      </header>

      {/* HERO */}
      <Section id="hero" className="font-body">
        <div className="relative overflow-hidden">
          {/* Gradient background */}
          <div
            className="absolute inset-0 -z-10"
            aria-hidden
            style={{
              background:
                "linear-gradient(135deg, "+COLORS.primary+" 0%, "+COLORS.light+" 35%, "+COLORS.accent+" 65%, "+COLORS.highlight+" 100%)",
            }}
          />
          {/* Acceleration shapes */}
          <svg className="absolute -right-16 top-10 -z-0 opacity-20" width="420" height="420" viewBox="0 0 420 420" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
            <circle cx="210" cy="210" r="210" fill="white" />
          </svg>
          <svg className="absolute left-[-120px] bottom-[-120px] -z-0 opacity-15" width="500" height="500" viewBox="0 0 500 500" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
            <rect x="0" y="0" width="500" height="500" rx="140" fill="white" />
          </svg>

          <Container className="relative py-20 sm:py-28 lg:py-32">
            <div className="mx-auto max-w-3xl text-center text-white">
              <Badge>Fast, expert partnerships</Badge>
              <motion.h1
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
                className="mt-6 font-display text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl"
              >
                Keep Pace. Keep Growing.
              </motion.h1>
              <p className="mx-auto mt-4 max-w-2xl text-base/relaxed sm:text-lg">
                Fast, expert partnerships for executives who want to drive growth efficiently.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Button className="rounded-full bg-white px-6 py-6 text-[var(--execla-dark)] hover:bg-white/90">
                  Get Started
                </Button>
                <Button variant="outline" className="rounded-full border-white/60 bg-transparent px-6 py-6 text-white hover:bg-white/10">
                  Learn More
                </Button>
              </div>
            </div>
          </Container>
        </div>
      </Section>

      {/* ABOUT */}
      <Section id="about" className="bg-white py-16 sm:py-20">
        <Container>
          <div className="grid items-center gap-10 md:grid-cols-2">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <h2 className="font-display text-3xl font-extrabold text-[var(--execla-dark)] sm:text-4xl">
                Efficiency That Drives Growth
              </h2>
              <p className="mt-4 max-w-prose text-[var(--execla-dark)]/80">
                Execla helps fast-moving executives manage their workload, maintain momentum, and unlock growth through
                highly-skilled partnerships.
              </p>
              <div className="mt-6 flex items-center gap-3 text-sm">
                <span className="inline-block h-2 w-2 rounded-full bg-[var(--execla-primary)]" />
                <span className="inline-block h-2 w-2 rounded-full bg-[var(--execla-accent)]" />
                <span className="inline-block h-2 w-2 rounded-full bg-[var(--execla-highlight)]" />
                <span className="text-[var(--execla-dark)]/50">Acceleration in action</span>
              </div>
            </motion.div>

            {/* Visual: acceleration "e" motif */}
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="relative">
              <div className="relative overflow-hidden rounded-3xl border border-black/5 bg-gradient-to-br from-white to-gray-50 p-8 shadow-xl">
                <div className="absolute -right-10 -top-10 h-40 w-40 rounded-3xl bg-[var(--execla-accent)] blur-2xl opacity-30" />
                <Logo className="mb-6" />
                <div className="space-y-3">
                  <div className="h-3 w-10/12 rounded-full bg-gradient-to-r from-[var(--execla-primary)] to-[var(--execla-highlight)]" />
                  <div className="h-3 w-8/12 rounded-full bg-gradient-to-r from-[var(--execla-primary)] to-[var(--execla-highlight)]" />
                  <div className="h-3 w-6/12 rounded-full bg-gradient-to-r from-[var(--execla-primary)] to-[var(--execla-highlight)]" />
                  <div className="h-3 w-4/12 rounded-full bg-gradient-to-r from-[var(--execla-primary)] to-[var(--execla-highlight)]" />
                </div>
                <p className="mt-6 text-sm text-[var(--execla-dark)]/60">Acceleration motif inspired by Execla's bold “e”.</p>
              </div>
            </motion.div>
          </div>
        </Container>
      </Section>

      {/* WHY CHOOSE EXECLA */}
      <Section id="why" className="bg-gray-50 py-16 sm:py-20">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-extrabold text-[var(--execla-dark)] sm:text-4xl">Why Choose Execla</h2>
            <p className="mt-3 text-[var(--execla-dark)]/70">We balance corporate efficiency with human warmth.</p>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <ValueCard
              icon={Zap}
              title="Speed & Efficiency"
              desc="We keep pace with your needs—on time, every time."
              delay={0.05}
            />
            <ValueCard
              icon={Users}
              title="Expert Partnership"
              desc="Trusted, skilled support tailored for executives."
              delay={0.1}
            />
            <ValueCard
              icon={TrendingUp}
              title="Sustainable Growth"
              desc="Maintain lead flow and operational momentum."
              delay={0.15}
            />
            <ValueCard
              icon={Handshake}
              title="Friendly & Professional"
              desc="Approachable, transparent, and reliable."
              delay={0.2}
            />
          </div>
        </Container>
      </Section>

      {/* BRAND PERSONALITY / VISUAL STORY */}
      <Section id="brand" className="bg-white py-16 sm:py-20">
        <Container>
          <div className="grid items-center gap-10 md:grid-cols-2">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <div className="inline-flex rounded-full bg-[var(--execla-dark)]/5 px-3 py-1 text-xs font-medium text-[var(--execla-dark)]">
                Brand Personality
              </div>
              <h3 className="mt-4 font-display text-3xl font-extrabold text-[var(--execla-dark)]">
                Taking Your Success to New Levels
              </h3>
              <p className="mt-3 text-[var(--execla-dark)]/80">
                Professional and trustworthy. Approachable and supportive. We create partnerships that move fast and feel
                seamless, so you can focus on leading and growing.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <span className="rounded-full bg-[var(--execla-primary)]/10 px-4 py-2 text-sm text-[var(--execla-dark)]">Responsive</span>
                <span className="rounded-full bg-[var(--execla-accent)]/10 px-4 py-2 text-sm text-[var(--execla-dark)]">Transparent</span>
                <span className="rounded-full bg-[var(--execla-highlight)]/20 px-4 py-2 text-sm text-[var(--execla-dark)]">Growth-Oriented</span>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.98 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <div className="relative overflow-hidden rounded-3xl border border-black/5 shadow-xl">
                <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-black/10 to-transparent" />
                {/* Collaborative image substitute (abstract) */}
                <div
                  className="h-72 w-full"
                  style={{
                    background:
                      `radial-gradient(1200px 300px at -10% 110%, ${COLORS.accent}22, transparent 60%),` +
                      `linear-gradient(135deg, ${COLORS.primary} 0%, ${COLORS.light} 40%, ${COLORS.highlight} 100%)`,
                  }}
                />
                <div className="absolute bottom-6 left-6">
                  <p className="font-display text-2xl font-extrabold text-white drop-shadow">Collaborate with Confidence</p>
                  <p className="mt-1 text-sm text-white/80">Executives + Execla = Momentum</p>
                </div>
              </div>
            </motion.div>
          </div>
        </Container>
      </Section>

      {/* CTA BANNER */}
      <Section id="cta" className="relative py-16">
        <Container>
          <div className="relative overflow-hidden rounded-3xl shadow-2xl ring-1 ring-black/5">
            <div
              className="absolute inset-0 -z-10"
              style={{
                background:
                  "linear-gradient(135deg, "+COLORS.primary+" 0%, "+COLORS.accent+" 50%, "+COLORS.highlight+" 100%)",
              }}
            />
            <div className="grid items-center gap-6 p-8 sm:p-10 md:grid-cols-[1fr_auto]">
              <div>
                <h3 className="font-display text-2xl font-extrabold text-white sm:text-3xl">
                  Taking Your Success to New Levels
                </h3>
                <p className="mt-2 max-w-prose text-white/85">
                  Ready to move faster with a partner who understands executive demands?
                </p>
              </div>
              <Button className="rounded-full bg-white px-6 py-6 text-[var(--execla-dark)] hover:bg-white/90">
                Start Your Partnership Today
              </Button>
            </div>
          </div>
        </Container>
      </Section>

      {/* FOOTER */}
      <footer id="contact" className="mt-10 border-t bg-white">
        <Container className="grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-3">
          <div className="space-y-4">
            <Logo />
            <p className="font-body text-sm text-[var(--execla-dark)]/70">
              Efficiency that drives growth. Fast, expert partnerships for executives.
            </p>
          </div>
          <div>
            <h4 className="mb-3 font-display text-lg font-extrabold text-[var(--execla-dark)]">Navigation</h4>
            <ul className="space-y-2 text-sm text-[var(--execla-dark)]/80">
              <li><a href="#hero" className="hover:text-[var(--execla-dark)] transition">Home</a></li>
              <li><a href="#about" className="hover:text-[var(--execla-dark)] transition">About</a></li>
              <li><a href="#why" className="hover:text-[var(--execla-dark)] transition">Services</a></li>
              <li><a href="#contact" className="hover:text-[var(--execla-dark)] transition">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-3 font-display text-lg font-extrabold text-[var(--execla-dark)]">Follow</h4>
            <div className="flex items-center gap-3">
              {/* Minimal social icons */}
              <a aria-label="LinkedIn" href="#" className="group inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow">
                <svg viewBox="0 0 24 24" className="h-5 w-5 text-[var(--execla-dark)] group-hover:opacity-90" fill="currentColor" aria-hidden>
                  <path d="M4.98 3.5C4.98 4.88 3.86 6 2.5 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8.5h4V24h-4V8.5zm7.5 0h3.8v2.1h.1c.5-1 1.8-2.1 3.7-2.1 4 0 4.7 2.6 4.7 6.1V24h-4v-6.9c0-1.6 0-3.7-2.3-3.7-2.3 0-2.6 1.8-2.6 3.6V24h-4V8.5z" />
                </svg>
              </a>
              <a aria-label="Twitter" href="#" className="group inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow">
                <svg viewBox="0 0 24 24" className="h-5 w-5 text-[var(--execla-dark)] group-hover:opacity-90" fill="currentColor" aria-hidden>
                  <path d="M23.4 4.8c-.8.4-1.6.6-2.5.8.9-.5 1.6-1.3 1.9-2.3-.8.5-1.8.9-2.8 1.1C19.1 3.5 18 3 16.8 3c-2.3 0-4.1 1.9-4.1 4.1 0 .3 0 .7.1 1C8.4 8 4.5 6.1 1.9 3.2c-.4.7-.6 1.4-.6 2.3 0 1.4.7 2.7 1.8 3.4-.7 0-1.4-.2-2-.6v.1c0 2 1.5 3.7 3.4 4.1-.4.1-.8.2-1.2.2-.3 0-.6 0-.8-.1.5 1.6 2 2.8 3.8 2.8-1.4 1.1-3.1 1.8-5 1.8-.3 0-.7 0-1-.1 1.8 1.1 3.9 1.7 6.2 1.7 7.4 0 11.5-6.1 11.5-11.5v-.5c.9-.7 1.6-1.5 2.1-2.4z" />
                </svg>
              </a>
              <a aria-label="Instagram" href="#" className="group inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/10 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow">
                <svg viewBox="0 0 24 24" className="h-5 w-5 text-[var(--execla-dark)] group-hover:opacity-90" fill="currentColor" aria-hidden>
                  <path d="M12 2.2c3.2 0 3.6 0 4.9.1 1.2.1 1.9.2 2.3.4.6.2 1 .5 1.4.9.4.4.7.8.9 1.4.2.4.3 1.1.4 2.3.1 1.3.1 1.7.1 4.9s0 3.6-.1 4.9c-.1 1.2-.2 1.9-.4 2.3-.2.6-.5 1-.9 1.4-.4.4-.8.7-1.4.9-.4.2-1.1.3-2.3.4-1.3.1-1.7.1-4.9.1s-3.6 0-4.9-.1c-1.2-.1-1.9-.2-2.3-.4-.6-.2-1-.5-1.4-.9-.4-.4-.7-.8-.9-1.4-.2-.4-.3-1.1-.4-2.3C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.9c.1-1.2.2-1.9.4-2.3.2-.6.5-1 .9-1.4.4-.4.8-.7 1.4-.9.4-.2 1.1-.3 2.3-.4 1.3-.1 1.7-.1 4.9-.1zm0 1.8c-3.1 0-3.5 0-4.8.1-1 .1-1.6.2-1.9.3-.5.2-.8.4-1.1.7-.3.3-.5.6-.7 1.1-.1.3-.2.9-.3 1.9-.1 1.3-.1 1.7-.1 4.8s0 3.5.1 4.8c.1 1 .2 1.6.3 1.9.2.5.4.8.7 1.1.3.3.6.5 1.1.7.3.1.9.2 1.9.3 1.3.1 1.7.1 4.8.1s3.5 0 4.8-.1c1-.1 1.6-.2 1.9-.3.5-.2.8-.4 1.1-.7.3-.3.6-.5.7-1.1.1-.3.2-.9.3-1.9.1-1.3.1-1.7.1-4.8s0-3.5-.1-4.8c-.1-1-.2-1.6-.3-1.9-.2-.5-.4-.8-.7-1.1-.3-.3-.6-.5-1.1-.7-.3-.1-.9-.2-1.9-.3-1.3-.1-1.7-.1-4.8-.1zM12 5.8a6.2 6.2 0 1 1 0 12.4 6.2 6.2 0 0 1 0-12.4zm7-1.3a1.4 1.4 0 1 1 0 2.8 1.4 1.4 0 0 1 0-2.8z" />
                </svg>
              </a>
            </div>
          </div>
        </Container>
        <div className="border-t py-6">
          <Container>
            <p className="text-center text-xs text-[var(--execla-dark)]/60">© {new Date().getFullYear()} Execla. All rights reserved.</p>
          </Container>
        </div>
      </footer>
    </div>
  );
}
