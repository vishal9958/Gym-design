import { useState, useEffect, useRef } from "react";
import { ArrowRight, Plus, Minus, ChevronDown, Phone, Calendar, ArrowUpRight } from "lucide-react";
import confetti from "canvas-confetti";

// ─── Data ────────────────────────────────────────────────────────────────────

const NAV_LINKS = ["Programs", "Trainers", "Transformations", "Membership", "Contact"];

const STATS = [
  { value: "5,000+", label: "Elite Members" },
  { value: "25+", label: "Expert Trainers" },
  { value: "98%", label: "Success Rate" },
  { value: "10+", label: "Years of Mastery" },
];

const PROGRAMS = [
  {
    id: "01",
    title: "Strength Training",
    description:
      "Scientific progressive overload methodologies refined for maximal strength gains and structural integrity. Built for athletes who demand results.",
    duration: "12 weeks",
    sessions: "4× per week",
    img: "photo-1534438327276-14e5300c3a48",
    tag: "Foundation",
  },
  {
    id: "02",
    title: "Body Recomposition",
    description:
      "Simultaneous fat loss and muscle growth through precision nutrition and periodized training. A rare, evidence-based protocol.",
    duration: "16 weeks",
    sessions: "5× per week",
    img: "photo-1571019613454-1cb2f99b2d8b",
    tag: "Transformation",
  },
  {
    id: "03",
    title: "Athletic Performance",
    description:
      "Sport-specific conditioning, explosive power development, and injury resilience for competitive athletes at every tier.",
    duration: "8 weeks",
    sessions: "6× per week",
    img: "photo-1517836357463-d25dfeac3438",
    tag: "Performance",
  },
  {
    id: "04",
    title: "Personal Coaching",
    description:
      "One-to-one mentorship from our senior coaches. Every variable — programming, nutrition, recovery — is individually engineered.",
    duration: "Ongoing",
    sessions: "Bespoke",
    img: "photo-1518611012118-696072aa579a",
    tag: "Elite",
  },
];

const TRANSFORMATIONS = [
  {
    name: "Marcus Reid",
    age: 34,
    duration: "6 months",
    program: "Body Recomposition",
    before: { weight: "102 kg", bodyfat: "28%", squat: "80 kg" },
    after: { weight: "86 kg", bodyfat: "11%", squat: "142 kg" },
    quote:
      "I had tried everything for five years. The level of detail and accountability here is unlike any fitness experience I have had before.",
    img: "photo-1583454110551-21f2fa2afe61",
  },
  {
    name: "Sophia Laine",
    age: 28,
    duration: "4 months",
    program: "Athletic Performance",
    before: { weight: "68 kg", bodyfat: "24%", squat: "55 kg" },
    after: { weight: "62 kg", bodyfat: "14%", squat: "90 kg" },
    quote:
      "My sprint times dropped, my strength doubled, and for the first time I feel like a true athlete. The programming is extraordinary.",
    img: "photo-1526506118085-60ce8714f8c5",
  },
];

const TRAINERS = [
  {
    name: "James Whitmore",
    title: "Head Performance Coach",
    certs: ["CSCS", "NSCA-CPT"],
    specialty: "Strength & Power",
    years: 12,
    img: "photo-1609899537878-579b2a2e7c76",
  },
  {
    name: "Elena Vasquez",
    title: "Senior Body Composition Specialist",
    certs: ["ACSM", "Precision Nutrition"],
    specialty: "Recomposition",
    years: 9,
    img: "photo-1595956553066-fe24a8c33395",
  },
  {
    name: "Kai Nakamura",
    title: "Athletic Performance Director",
    certs: ["USAW", "FMS"],
    specialty: "Speed & Agility",
    years: 14,
    img: "photo-1531384441138-2736e62e0919",
  },
];

const PLANS = [
  {
    tier: "Essential",
    price: "£149",
    period: "/month",
    note: "Minimum 3-month commitment",
    features: [
      "Full facility access",
      "2× group classes per week",
      "Monthly fitness assessment",
      "Nutrition guidelines",
      "App & progress tracking",
    ],
    cta: "Start Essential",
    highlight: false,
  },
  {
    tier: "Performance",
    price: "£299",
    period: "/month",
    note: "Most selected plan",
    features: [
      "Everything in Essential",
      "Unlimited group classes",
      "1× weekly personal coaching",
      "Bespoke programming",
      "Quarterly body composition scan",
      "Priority booking",
    ],
    cta: "Start Performance",
    highlight: true,
  },
  {
    tier: "Elite",
    price: "£599",
    period: "/month",
    note: "By application only",
    features: [
      "Everything in Performance",
      "3× weekly personal coaching",
      "Concierge recovery sessions",
      "Blood panel analysis",
      "Dedicated locker",
      "Nutrition consultation",
    ],
    cta: "Apply for Elite",
    highlight: false,
  },
];

const GALLERY_IMGS = [
  { id: "photo-1540497077202-7c8a3999166f", span: "col-span-2 row-span-2" },
  { id: "photo-1574680096145-d05b474e2155", span: "col-span-1 row-span-1" },
  { id: "photo-1517838277536-f5f99be501cd", span: "col-span-1 row-span-1" },
  { id: "photo-1502904550040-7534597429ae", span: "col-span-1 row-span-2" },
  { id: "photo-1571902943202-507ec2618e8f", span: "col-span-1 row-span-1" },
  { id: "photo-1434682881908-b43d0467b798", span: "col-span-1 row-span-1" },
];

// ─── Helpers ─────────────────────────────────────────────────────────────────

function unsplash(id: string, w: number, h: number) {
  return `https://images.unsplash.com/${id}?w=${w}&h=${h}&fit=crop&auto=format`;
}

// ─── Components ──────────────────────────────────────────────────────────────

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  function scrollTo(id: string) {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-[#F6F5F2]/95 backdrop-blur-sm border-b border-border" : "bg-transparent"
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex items-center justify-between h-16 md:h-20">
        <span
          className="font-['Bebas_Neue'] text-2xl tracking-widest text-foreground cursor-pointer select-none"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          APEX
        </span>

        <div className="hidden md:flex items-center gap-10">
          {NAV_LINKS.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              className="text-sm font-['Manrope'] font-medium text-muted-foreground hover:text-foreground transition-colors tracking-wide"
            >
              {link}
            </button>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-4">
          <button className="text-sm font-['Manrope'] font-medium text-foreground tracking-wide hover:text-primary transition-colors">
            Sign In
          </button>
          <button
            onClick={() => scrollTo("Contact")}
            className="bg-foreground text-[#F6F5F2] text-sm font-['Manrope'] font-semibold tracking-wide px-5 py-2.5 hover:bg-primary transition-colors duration-300"
          >
            Book Free Trial
          </button>
        </div>

        <button
          className="md:hidden text-foreground"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <Minus size={22} /> : <Plus size={22} />}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-[#F6F5F2] border-t border-border px-6 pb-8 pt-4 flex flex-col gap-6">
          {NAV_LINKS.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              className="text-left text-xl font-['Bebas_Neue'] tracking-widest text-foreground"
            >
              {link}
            </button>
          ))}
          <button
            onClick={() => scrollTo("Contact")}
            className="mt-2 bg-foreground text-[#F6F5F2] text-sm font-['Manrope'] font-semibold tracking-wide px-5 py-3 text-left"
          >
            Book Free Trial →
          </button>
        </div>
      )}
    </nav>
  );
}

function Hero() {
  return (
    <section className="min-h-screen grid grid-cols-1 lg:grid-cols-2 pt-16 md:pt-20">
      {/* Left */}
      <div className="flex flex-col justify-end pb-16 md:pb-24 px-6 md:px-12 lg:px-16 pt-20 lg:pt-0">
        <div className="mb-6">
          <span className="inline-block text-xs font-['Manrope'] font-semibold tracking-[0.25em] text-primary uppercase border border-primary px-3 py-1.5">
            Est. 2014 · London
          </span>
        </div>

        <h1
          className="font-['Bebas_Neue'] text-[clamp(4rem,10vw,9rem)] leading-[0.9] tracking-wide text-foreground mb-8"
        >
          Transform<br />Your<br />Limits
        </h1>

        <p className="font-['Manrope'] text-[1.05rem] leading-relaxed text-muted-foreground max-w-md mb-10">
          Performance-driven training programs designed for strength, discipline,
          and long-term results. No shortcuts. No compromises.
        </p>

        <div className="flex flex-wrap gap-4">
          <button
            onClick={() => document.getElementById("membership")?.scrollIntoView({ behavior: "smooth" })}
            className="group bg-primary text-white font-['Manrope'] font-semibold text-sm tracking-wide px-7 py-4 hover:bg-[#244940] transition-colors duration-300 flex items-center gap-3"
          >
            Start Your Journey
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-200" />
          </button>
          <button
            onClick={() => document.getElementById("programs")?.scrollIntoView({ behavior: "smooth" })}
            className="border border-foreground text-foreground font-['Manrope'] font-semibold text-sm tracking-wide px-7 py-4 hover:bg-foreground hover:text-[#F6F5F2] transition-colors duration-300"
          >
            View Programs
          </button>
        </div>

        <div className="mt-16 pt-8 border-t border-border grid grid-cols-2 gap-6 max-w-sm">
          <div>
            <div className="font-['Bebas_Neue'] text-4xl tracking-wide text-foreground">5,000+</div>
            <div className="font-['Manrope'] text-xs text-muted-foreground tracking-widest uppercase mt-1">Elite Members</div>
          </div>
          <div>
            <div className="font-['Bebas_Neue'] text-4xl tracking-wide text-foreground">98%</div>
            <div className="font-['Manrope'] text-xs text-muted-foreground tracking-widest uppercase mt-1">Success Rate</div>
          </div>
        </div>
      </div>

      {/* Right — hero image */}
      <div className="relative h-[60vw] lg:h-auto bg-[#D4D0C8] overflow-hidden">
        <img
          src={unsplash("photo-1571019613454-1cb2f99b2d8b", 1200, 1600)}
          alt="Elite athlete in training"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/30 to-transparent" />

        {/* Floating badge */}
        <div className="absolute bottom-8 left-8 bg-white/95 backdrop-blur-sm px-5 py-4 max-w-[200px]">
          <div className="font-['Manrope'] text-xs text-muted-foreground tracking-widest uppercase mb-1">Current Program</div>
          <div className="font-['Bebas_Neue'] text-xl tracking-wide text-foreground">Strength Phase III</div>
          <div className="flex items-center gap-2 mt-2">
            <div className="w-2 h-2 rounded-full bg-primary" />
            <span className="font-['Manrope'] text-xs text-muted-foreground">Week 8 of 12</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section className="border-t border-b border-border bg-foreground">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 grid grid-cols-2 md:grid-cols-4">
        {STATS.map((stat, i) => (
          <div
            key={stat.label}
            className={`py-12 md:py-16 px-6 md:px-10 ${i < STATS.length - 1 ? "border-r border-white/10" : ""}`}
          >
            <div className="font-['Bebas_Neue'] text-[clamp(2.5rem,5vw,4rem)] leading-none tracking-wide text-white mb-2">
              {stat.value}
            </div>
            <div className="font-['Manrope'] text-xs font-medium tracking-[0.2em] uppercase text-white/50">
              {stat.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Programs() {
  return (
    <section id="programs" className="py-24 md:py-36">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="font-['Manrope'] text-xs font-semibold tracking-[0.25em] uppercase text-primary mb-4">
              Our Programs
            </div>
            <h2 className="font-['Bebas_Neue'] text-[clamp(3rem,6vw,6rem)] leading-[0.9] tracking-wide text-foreground">
              Engineered<br />for Results
            </h2>
          </div>
          <p className="font-['Manrope'] text-[0.95rem] leading-relaxed text-muted-foreground max-w-sm md:text-right">
            Each program is built on peer-reviewed science and refined through
            thousands of hours of coaching experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-border">
          {PROGRAMS.map((program) => (
            <div
              key={program.id}
              className="group bg-[#F6F5F2] hover:bg-white transition-colors duration-500 p-0 overflow-hidden cursor-pointer"
            >
              <div className="relative h-72 bg-[#D4D0C8] overflow-hidden">
                <img
                  src={unsplash(program.img, 800, 600)}
                  alt={program.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#111111]/60" />
                <span className="absolute top-5 left-5 bg-primary text-white font-['Manrope'] text-xs font-semibold tracking-[0.2em] uppercase px-3 py-1">
                  {program.tag}
                </span>
                <span className="absolute top-5 right-5 font-['Bebas_Neue'] text-white/40 text-5xl tracking-wider">
                  {program.id}
                </span>
              </div>

              <div className="p-8 md:p-10">
                <h3 className="font-['Bebas_Neue'] text-4xl tracking-wide text-foreground mb-3">
                  {program.title}
                </h3>
                <p className="font-['Manrope'] text-sm leading-relaxed text-muted-foreground mb-6">
                  {program.description}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex gap-6">
                    <div>
                      <div className="font-['Manrope'] text-[10px] font-semibold tracking-[0.2em] uppercase text-muted-foreground mb-0.5">Duration</div>
                      <div className="font-['Manrope'] text-sm font-semibold text-foreground">{program.duration}</div>
                    </div>
                    <div>
                      <div className="font-['Manrope'] text-[10px] font-semibold tracking-[0.2em] uppercase text-muted-foreground mb-0.5">Frequency</div>
                      <div className="font-['Manrope'] text-sm font-semibold text-foreground">{program.sessions}</div>
                    </div>
                  </div>
                  <button className="group/btn flex items-center gap-2 text-primary font-['Manrope'] text-sm font-semibold tracking-wide hover:gap-3 transition-all duration-200">
                    Learn more <ArrowUpRight size={15} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Transformations() {
  const [active, setActive] = useState(0);

  return (
    <section id="transformations" className="py-24 md:py-36 bg-foreground">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="mb-16">
          <div className="font-['Manrope'] text-xs font-semibold tracking-[0.25em] uppercase text-primary mb-4">
            Transformation Stories
          </div>
          <h2 className="font-['Bebas_Neue'] text-[clamp(3rem,6vw,6rem)] leading-[0.9] tracking-wide text-white">
            Real People.<br />Real Results.
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Story navigation */}
          <div className="flex flex-col gap-0">
            {TRANSFORMATIONS.map((t, i) => (
              <button
                key={t.name}
                onClick={() => setActive(i)}
                className={`text-left p-8 border-b border-white/10 transition-all duration-300 ${
                  active === i ? "bg-white/5" : "hover:bg-white/3"
                }`}
              >
                <div className="flex items-start justify-between">
                  <div>
                    <div className="font-['Bebas_Neue'] text-2xl tracking-wide text-white mb-1">{t.name}</div>
                    <div className="font-['Manrope'] text-xs text-white/40 tracking-widest uppercase">
                      {t.program} · {t.duration}
                    </div>
                  </div>
                  <ChevronDown
                    size={16}
                    className={`text-primary transition-transform duration-300 mt-1 ${active === i ? "rotate-180" : ""}`}
                  />
                </div>

                {active === i && (
                  <div className="mt-6">
                    <p className="font-['Manrope'] text-sm leading-relaxed text-white/60 italic mb-8">
                      "{t.quote}"
                    </p>
                    <div className="grid grid-cols-3 gap-4">
                      {(["weight", "bodyfat", "squat"] as const).map((key) => (
                        <div key={key} className="border border-white/10 p-4">
                          <div className="font-['Manrope'] text-[10px] font-semibold tracking-[0.2em] uppercase text-white/30 mb-2">{key === "bodyfat" ? "Body Fat" : key === "squat" ? "1RM Squat" : "Weight"}</div>
                          <div className="font-['Bebas_Neue'] text-xl text-white/40 line-through">{t.before[key]}</div>
                          <div className="font-['Bebas_Neue'] text-2xl text-primary">{t.after[key]}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </button>
            ))}
          </div>

          {/* Portrait */}
          <div className="relative bg-[#1A1A1A] overflow-hidden aspect-[3/4]">
            <img
              src={unsplash(TRANSFORMATIONS[active].img, 800, 1067)}
              alt={`${TRANSFORMATIONS[active].name} transformation`}
              key={active}
              className="w-full h-full object-cover object-top"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#111111] via-[#111111]/60 to-transparent p-8">
              <div className="font-['Manrope'] text-[10px] font-semibold tracking-[0.25em] uppercase text-primary mb-2">
                {TRANSFORMATIONS[active].program}
              </div>
              <div className="font-['Bebas_Neue'] text-3xl tracking-wide text-white">
                {TRANSFORMATIONS[active].name}
              </div>
              <div className="font-['Manrope'] text-xs text-white/50 mt-1">
                Age {TRANSFORMATIONS[active].age} · {TRANSFORMATIONS[active].duration}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Trainers() {
  return (
    <section id="trainers" className="py-24 md:py-36">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="font-['Manrope'] text-xs font-semibold tracking-[0.25em] uppercase text-primary mb-4">
              Our Coaches
            </div>
            <h2 className="font-['Bebas_Neue'] text-[clamp(3rem,6vw,6rem)] leading-[0.9] tracking-wide text-foreground">
              The Best<br />in the Field
            </h2>
          </div>
          <p className="font-['Manrope'] text-[0.95rem] leading-relaxed text-muted-foreground max-w-sm md:text-right">
            Every Apex coach holds elite-level certifications and a minimum
            of eight years of applied performance experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border">
          {TRAINERS.map((trainer) => (
            <div key={trainer.name} className="group bg-[#F6F5F2] overflow-hidden">
              <div className="relative bg-[#D4D0C8] overflow-hidden" style={{ aspectRatio: "4/5" }}>
                <img
                  src={unsplash(trainer.img, 600, 750)}
                  alt={trainer.name}
                  className="w-full h-full object-cover object-top group-hover:scale-103 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#111111]/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>
              <div className="p-7 border-t border-border">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <div className="font-['Bebas_Neue'] text-2xl tracking-wide text-foreground">{trainer.name}</div>
                    <div className="font-['Manrope'] text-xs text-muted-foreground mt-0.5">{trainer.title}</div>
                  </div>
                  <div className="font-['Bebas_Neue'] text-3xl text-primary/20">{trainer.years}Y</div>
                </div>
                <div className="flex gap-2 flex-wrap mt-4">
                  {trainer.certs.map((c) => (
                    <span
                      key={c}
                      className="font-['Manrope'] text-[10px] font-semibold tracking-[0.2em] uppercase text-primary border border-primary/30 px-2 py-1"
                    >
                      {c}
                    </span>
                  ))}
                  <span className="font-['Manrope'] text-[10px] font-semibold tracking-[0.2em] uppercase text-muted-foreground border border-border px-2 py-1">
                    {trainer.specialty}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Membership() {
  const [billing, setBilling] = useState<"monthly" | "annual">("monthly");

  return (
    <section id="membership" className="py-24 md:py-36 bg-[#EEECEA]">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <div className="font-['Manrope'] text-xs font-semibold tracking-[0.25em] uppercase text-primary mb-4">
            Membership
          </div>
          <h2 className="font-['Bebas_Neue'] text-[clamp(3rem,6vw,6rem)] leading-[0.9] tracking-wide text-foreground mb-6">
            Invest in<br />Excellence
          </h2>

          <div className="inline-flex items-center border border-border bg-white p-1 mt-4">
            {(["monthly", "annual"] as const).map((b) => (
              <button
                key={b}
                onClick={() => setBilling(b)}
                className={`font-['Manrope'] text-sm font-semibold tracking-wide px-6 py-2.5 transition-all duration-200 ${
                  billing === b ? "bg-foreground text-white" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {b === "monthly" ? "Monthly" : "Annual (−20%)"}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-border">
          {PLANS.map((plan) => {
            const price =
              billing === "annual"
                ? `£${Math.round(parseInt(plan.price.slice(1)) * 0.8)}`
                : plan.price;
            return (
              <div
                key={plan.tier}
                className={`relative p-10 md:p-12 flex flex-col ${
                  plan.highlight ? "bg-foreground" : "bg-white"
                }`}
              >
                {plan.highlight && (
                  <div className="absolute top-0 left-0 right-0 h-0.5 bg-primary" />
                )}
                <div className={`font-['Manrope'] text-xs font-semibold tracking-[0.25em] uppercase mb-6 ${plan.highlight ? 'text-primary' : 'text-muted-foreground'}`}>
                  <span className={plan.highlight ? "text-primary" : "text-muted-foreground"}>
                    {plan.note}
                  </span>
                </div>

                <div className={`font-['Bebas_Neue'] text-3xl tracking-wide mb-1 ${plan.highlight ? 'text-white' : 'text-foreground'}`}>
                  <span className={plan.highlight ? "text-white" : "text-foreground"}>
                    {plan.tier}
                  </span>
                </div>

                <div className={`flex items-baseline gap-1 mb-10 border-b pb-10 ${plan.highlight ? 'border-white/10' : 'border-border'}`}>
                  <span className={`font-['Bebas_Neue'] text-[clamp(3rem,5vw,4.5rem)] leading-none tracking-wide ${plan.highlight ? "text-white" : "text-foreground"}`}>
                    {price}
                  </span>
                  <span className={`font-['Manrope'] text-sm ${plan.highlight ? "text-white/40" : "text-muted-foreground"}`}>
                    {plan.period}
                  </span>
                </div>

                <ul className="flex flex-col gap-4 mb-10 flex-1">
                  {plan.features.map((f) => (
                    <li
                      key={f}
                      className={`font-['Manrope'] text-sm flex items-start gap-3 ${
                        plan.highlight ? "text-white/70" : "text-muted-foreground"
                      }`}
                    >
                      <span className="mt-0.5 w-4 h-4 flex-shrink-0 flex items-center justify-center border border-primary text-primary text-[10px] font-bold">
                        ✓
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                  className={`w-full py-4 font-['Manrope'] font-semibold text-sm tracking-wide transition-colors duration-300 ${
                    plan.highlight
                      ? "bg-primary text-white hover:bg-[#244940]"
                      : "bg-foreground text-white hover:bg-primary"
                  }`}
                >
                  {plan.cta}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  return (
    <section className="py-24 md:py-36">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="mb-16">
          <div className="font-['Manrope'] text-xs font-semibold tracking-[0.25em] uppercase text-primary mb-4">
            The Environment
          </div>
          <h2 className="font-['Bebas_Neue'] text-[clamp(3rem,6vw,6rem)] leading-[0.9] tracking-wide text-foreground">
            Where Discipline<br />Meets Design
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-px bg-border">
          {GALLERY_IMGS.map((img, i) => (
            <div
              key={img.id}
              className={`relative bg-[#D4D0C8] overflow-hidden group ${
                i === 0 ? "row-span-2" : ""
              }`}
              style={{ aspectRatio: i === 0 ? "1/1.4" : "4/3" }}
            >
              <img
                src={unsplash(img.id, i === 0 ? 800 : 600, i === 0 ? 1120 : 450)}
                alt={`Apex training facility ${i + 1}`}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [goal, setGoal] = useState("");
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
    confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.6 },
      colors: ["#2E5B4F", "#EEECEA", "#ffffff"],
      disableForReducedMotion: true
    });
  }

  return (
    <section id="contact" className="py-24 md:py-36 bg-foreground">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
        {/* Left */}
        <div>
          <div className="font-['Manrope'] text-xs font-semibold tracking-[0.25em] uppercase text-primary mb-6">
            Get Started
          </div>
          <h2 className="font-['Bebas_Neue'] text-[clamp(3rem,6vw,6.5rem)] leading-[0.9] tracking-wide text-white mb-8">
            Begin Your<br />Transformation
          </h2>
          <p className="font-['Manrope'] text-[0.95rem] leading-relaxed text-white/50 mb-12 max-w-sm">
            Book a complimentary consultation and free trial session. Our coaches
            will assess your current level and design your personal roadmap.
          </p>

          <div className="flex flex-col gap-5">
            <a
              href="tel:+442071234567"
              className="group flex items-center gap-5 border border-white/10 px-7 py-5 hover:border-primary transition-colors duration-300"
            >
              <div className="w-10 h-10 flex items-center justify-center border border-primary text-primary">
                <Phone size={16} />
              </div>
              <div>
                <div className="font-['Manrope'] text-[10px] font-semibold tracking-[0.2em] uppercase text-white/30 mb-0.5">Call Direct</div>
                <div className="font-['Manrope'] text-sm font-semibold text-white">+44 207 123 4567</div>
              </div>
              <ArrowUpRight size={16} className="text-white/20 ml-auto group-hover:text-primary transition-colors" />
            </a>

            <button
              onClick={() => document.getElementById("membership")?.scrollIntoView({ behavior: "smooth" })}
              className="group flex items-center gap-5 border border-white/10 px-7 py-5 hover:border-primary transition-colors duration-300"
            >
              <div className="w-10 h-10 flex items-center justify-center border border-primary text-primary">
                <Calendar size={16} />
              </div>
              <div className="text-left">
                <div className="font-['Manrope'] text-[10px] font-semibold tracking-[0.2em] uppercase text-white/30 mb-0.5">Schedule</div>
                <div className="font-['Manrope'] text-sm font-semibold text-white">Free Trial Session</div>
              </div>
              <ArrowUpRight size={16} className="text-white/20 ml-auto group-hover:text-primary transition-colors" />
            </button>
          </div>
        </div>

        {/* Form */}
        <div className="border border-white/10 p-8 md:p-12">
          {sent ? (
            <div className="py-12 text-center">
              <div className="font-['Bebas_Neue'] text-5xl tracking-wide text-primary mb-4">Received</div>
              <p className="font-['Manrope'] text-sm text-white/50 leading-relaxed">
                We will reach out within 24 hours to schedule your complimentary consultation.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <div>
                <label className="block font-['Manrope'] text-[10px] font-semibold tracking-[0.2em] uppercase text-white/40 mb-2">
                  Full Name
                </label>
                <input
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  className="w-full bg-transparent border border-white/10 focus:border-primary outline-none px-5 py-4 font-['Manrope'] text-sm text-white placeholder:text-white/20 transition-colors duration-200"
                />
              </div>
              <div>
                <label className="block font-['Manrope'] text-[10px] font-semibold tracking-[0.2em] uppercase text-white/40 mb-2">
                  Email Address
                </label>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="w-full bg-transparent border border-white/10 focus:border-primary outline-none px-5 py-4 font-['Manrope'] text-sm text-white placeholder:text-white/20 transition-colors duration-200"
                />
              </div>
              <div>
                <label className="block font-['Manrope'] text-[10px] font-semibold tracking-[0.2em] uppercase text-white/40 mb-2">
                  Primary Goal
                </label>
                <select
                  required
                  value={goal}
                  onChange={(e) => setGoal(e.target.value)}
                  className="w-full bg-[#1A1A1A] border border-white/10 focus:border-primary outline-none px-5 py-4 font-['Manrope'] text-sm text-white transition-colors duration-200 appearance-none cursor-pointer"
                >
                  <option value="" disabled className="text-white/30">Select your goal</option>
                  <option value="strength">Build Strength</option>
                  <option value="recomposition">Body Recomposition</option>
                  <option value="performance">Athletic Performance</option>
                  <option value="coaching">Personal Coaching</option>
                </select>
              </div>
              <button
                type="submit"
                className="mt-2 bg-primary text-white font-['Manrope'] font-semibold text-sm tracking-wide py-4 hover:bg-[#244940] transition-colors duration-300 flex items-center justify-center gap-3 group"
              >
                Book Free Consultation
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-200" />
              </button>
              <p className="font-['Manrope'] text-[11px] text-white/25 text-center leading-relaxed">
                No commitment required. Response within 24 hours.
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-foreground py-12">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        <div>
          <div className="font-['Bebas_Neue'] text-2xl tracking-widest text-white mb-1">APEX</div>
          <div className="font-['Manrope'] text-xs text-white/30 tracking-wide">
            Performance Training · London, UK
          </div>
        </div>
        <div className="flex flex-wrap gap-8">
          {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((link) => (
            <a
              key={link}
              href="#"
              className="font-['Manrope'] text-xs text-white/30 hover:text-white/60 transition-colors tracking-wide"
            >
              {link}
            </a>
          ))}
        </div>
        <div className="font-['Manrope'] text-xs text-white/20">
          © 2024 Apex Performance. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

// ─── App ─────────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <div className="bg-background text-foreground overflow-x-hidden">
      <Nav />
      <Hero />
      <Stats />
      <Programs />
      <Transformations />
      <Trainers />
      <Membership />
      <Gallery />
      <Contact />
      <Footer />
    </div>
  );
}
