import { createFileRoute } from "@tanstack/react-router";
import {
  GraduationCap,
  BookOpen,
  Trophy,
  Users,
  Laptop,
  Target,
  MapPin,
  Phone,
  Clock,
  Star,
  ArrowRight,
  Menu,
  X,
  CheckCircle2,
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ProgramsFacilities } from "@/components/ProgramsFacilities";
import { useParallax } from "@/hooks/use-parallax";
import { useReveal } from "@/hooks/use-reveal";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Alset Educational Institutions | Coaching in Bhavanipuram, Vijayawada" },
      {
        name: "description",
        content:
          "Result-oriented coaching for Class 1 to Intermediate (CBSE & State). Personalized attention, expert faculty, Olympiad prep in Bhavanipuram, Vijayawada.",
      },
      { property: "og:title", content: "Alset Educational Institutions" },
      {
        property: "og:description",
        content: "Result-Oriented Coaching for Academic Excellence in Vijayawada.",
      },
    ],
    links: [
      {
        rel: "preconnect",
        href: "https://fonts.googleapis.com",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Poppins:wght@500;600;700;800&family=Open+Sans:wght@400;500;600&display=swap",
      },
    ],
  }),
});

const services = [
  {
    icon: BookOpen,
    title: "Tuition Classes 1–Intermediate",
    desc: "Comprehensive coaching for CBSE & State Board syllabi with conceptual clarity.",
  },
  {
    icon: Trophy,
    title: "Class 10 Board Preparation",
    desc: "Specialized prep with mock tests, revision plans & performance tracking.",
  },
  {
    icon: Target,
    title: "Class 9 Concept Coaching",
    desc: "Strong foundation in Maths & Science through concept-first teaching.",
  },
  {
    icon: GraduationCap,
    title: "Olympiad & Foundation",
    desc: "Competitive readiness programs for Olympiads and entrance exams.",
  },
  {
    icon: Laptop,
    title: "Online & Offline Learning",
    desc: "Flexible learning modes with regular assessments and feedback.",
  },
  {
    icon: Users,
    title: "Low Student-Teacher Ratio",
    desc: "Personalized attention ensures every student progresses confidently.",
  },
];

import { useSupabaseGallery } from "@/hooks/use-supabase-gallery";
import { Link } from "@tanstack/react-router";
import { 
  Facebook, 
  Twitter, 
  Instagram, 
  Linkedin, 
  Mail, 
  Youtube 
} from "lucide-react";

const reviews = [
  {
    name: "Lakshmi P.",
    role: "Parent, Class 10",
    text: "My daughter scored 95% in boards! The teachers' attention to each student is remarkable. Highly recommend Alset.",
    rating: 5,
  },
  {
    name: "Ravi Teja",
    role: "Intermediate Student",
    text: "Concepts are explained so clearly. Mock tests and doubt sessions made a huge difference in my preparation.",
    rating: 5,
  },
  {
    name: "Sushma R.",
    role: "Parent, Class 9",
    text: "The faculty is patient and skilled. My son's confidence in Maths and Science has grown immensely this year.",
    rating: 5,
  },
  {
    name: "Anil Kumar",
    role: "Parent, Class 5",
    text: "Best coaching center in Bhavanipuram. Structured programs and regular updates on progress. Truly result-oriented.",
    rating: 5,
  },
  {
    name: "Priya M.",
    role: "Olympiad Student",
    text: "I qualified for the national level Olympiad thanks to Alset's foundation program. Forever grateful!",
    rating: 5,
  },
];

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { galleryItems, loading: galleryLoading, heroImage, aboutImage } = useSupabaseGallery();

  const navLinks = [
    { href: "#about", label: "About" },
    { href: "#services", label: "Services" },
    { href: "#programs", label: "Programs" },
    { href: "#gallery", label: "Gallery" },
    { href: "#reviews", label: "Reviews" },
    { href: "#contact", label: "Contact" },
  ];

  const heroBlob1 = useParallax<HTMLDivElement>(0.35);
  const heroBlob2 = useParallax<HTMLDivElement>(-0.25);
  const aboutParallax = useParallax<HTMLDivElement>(0.2);
  const aboutReveal = useReveal<HTMLDivElement>();
  const servicesReveal = useReveal<HTMLDivElement>();
  const contactReveal = useReveal<HTMLDivElement>();

  return (
    <div className="min-h-screen bg-background">
      {/* Nav */}
      <header className="sticky top-0 z-50 backdrop-blur-lg bg-background/80 border-b border-border">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <a href="#top" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-lg bg-gradient-hero flex items-center justify-center shadow-soft">
              <GraduationCap className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-heading font-bold text-lg text-foreground">Alset</span>
          </a>
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm font-medium text-muted-foreground hover:text-primary transition-smooth"
              >
                {l.label}
              </a>
            ))}
            <Button asChild variant="default" size="sm" className="shadow-soft">
              <a href="#contact">Enroll Now</a>
            </Button>
          </div>
          <button
            className="md:hidden p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
          >
            {menuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </nav>
        {menuOpen && (
          <div className="md:hidden border-t border-border bg-background">
            <div className="px-4 py-4 flex flex-col gap-3">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-sm font-medium text-foreground py-2"
                >
                  {l.label}
                </a>
              ))}
              <Button asChild variant="default" size="sm">
                <a href="#contact" onClick={() => setMenuOpen(false)}>
                  Enroll Now
                </a>
              </Button>
            </div>
          </div>
        )}
      </header>

      {/* Hero */}
      <section id="top" className="relative overflow-hidden bg-gradient-soft">
        <div ref={heroBlob1} className="absolute top-20 -right-20 w-96 h-96 rounded-full bg-accent/20 blur-3xl animate-float" />
        <div ref={heroBlob2} className="absolute bottom-0 -left-20 w-96 h-96 rounded-full bg-primary/20 blur-3xl animate-float" style={{ animationDelay: "2s" }} />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-24 lg:pt-24 lg:pb-32 grid lg:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold mb-6">
              <Star className="w-4 h-4 fill-current" />
              Trusted by 1000+ Students in Vijayawada
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-foreground leading-tight mb-6">
              Result-Oriented Coaching for{" "}
              <span className="bg-gradient-hero bg-clip-text text-transparent">
                Academic Excellence
              </span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-xl">
              Alset Educational Institutions delivers concept-driven coaching for Class 1 to
              Intermediate — CBSE & State syllabi — with personalized attention and proven results.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" className="shadow-elegant text-base">
                <a href="#contact">
                  Enroll Now <ArrowRight className="ml-1 w-4 h-4" />
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="text-base border-primary/30 hover:bg-primary/5"
              >
                <a href="#contact">Book a Demo Class</a>
              </Button>
            </div>
            <div className="flex flex-wrap gap-6 mt-10 pt-8 border-t border-border">
              {[
                { v: "15+", l: "Years Experience" },
                { v: "95%", l: "Success Rate" },
                { v: "1000+", l: "Happy Students" },
              ].map((s) => (
                <div key={s.l}>
                  <div className="text-2xl font-heading font-bold text-primary">{s.v}</div>
                  <div className="text-xs text-muted-foreground">{s.l}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative animate-fade-up" style={{ animationDelay: "0.2s" }}>
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-elegant bg-gradient-hero flex items-center justify-center">
              {heroImage?.url ? (
                <img
                  src={heroImage.url}
                  alt="Alset Hero"
                  className="absolute inset-0 w-full h-full object-cover"
                />
              ) : (
                <div className="text-center text-primary-foreground/90 p-8">
                  <GraduationCap className="w-24 h-24 mx-auto mb-4 opacity-60" />
                  <p className="font-heading font-semibold text-lg">Hero Image</p>
                  <p className="text-sm opacity-75 mt-1">Upload via Admin Portal → Main 1</p>
                </div>
              )}
            </div>
            <div className="absolute -bottom-6 -left-6 bg-card border border-border rounded-2xl p-4 shadow-elegant flex items-center gap-3 animate-float">
              <div className="w-12 h-12 rounded-full bg-success/15 flex items-center justify-center">
                <Trophy className="w-6 h-6 text-success" />
              </div>
              <div>
                <div className="font-heading font-bold text-foreground">Top Ranks</div>
                <div className="text-xs text-muted-foreground">in Board Exams</div>
              </div>
            </div>
            <div className="absolute -top-4 -right-4 bg-card border border-border rounded-2xl p-4 shadow-elegant flex items-center gap-3 animate-float" style={{ animationDelay: "1s" }}>
              <div className="w-12 h-12 rounded-full bg-accent/20 flex items-center justify-center">
                <Users className="w-6 h-6 text-accent" />
              </div>
              <div>
                <div className="font-heading font-bold text-foreground">Small Batches</div>
                <div className="text-xs text-muted-foreground">Personal attention</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <div className="aspect-[5/4] rounded-3xl overflow-hidden bg-gradient-to-br from-secondary to-muted flex items-center justify-center order-last lg:order-first shadow-soft">
            {aboutImage?.url ? (
              <img
                src={aboutImage.url}
                alt="About Alset Classroom"
                className="w-full h-full object-cover"
              />
            ) : (
              <div ref={aboutParallax} className="text-center text-muted-foreground p-8 will-change-transform">
                <BookOpen className="w-20 h-20 mx-auto mb-3 opacity-40" />
                <p className="font-heading font-semibold">Classroom Environment Image</p>
                <p className="text-sm mt-1">Upload via Admin Portal → Main 2</p>
              </div>
            )}
          </div>
          <div ref={aboutReveal} className="reveal reveal-right">
            <span className="text-sm font-bold text-accent uppercase tracking-wider">About Us</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mt-2 mb-6">
              Where Concepts Meet <span className="text-primary">Confidence</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-6">
              Located in Bhavanipuram, Vijayawada, Alset Educational Institutions provides
              high-quality coaching for students from Class 1 to Intermediate across CBSE and
              State syllabi. With a strong focus on conceptual learning and a low student-teacher
              ratio, we ensure personalized attention and consistent academic improvement.
            </p>
            <ul className="space-y-3">
              {[
                "Experienced and dedicated faculty",
                "Structured programs proven to deliver results",
                "Conceptual clarity over rote learning",
                "Regular assessments and parent updates",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
                  <span className="text-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-20 lg:py-28 bg-gradient-soft">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div ref={servicesReveal} className="reveal text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mt-2 mb-4">
              Comprehensive Coaching Solutions
            </h2>
            <p className="text-muted-foreground text-lg">
              Tailored programs designed to nurture every learner from foundation to excellence.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s) => (
              <div
                key={s.title}
                className="group bg-card border border-border rounded-2xl p-6 shadow-soft hover:shadow-elegant hover:-translate-y-1 transition-smooth"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-hero flex items-center justify-center mb-4 group-hover:scale-110 transition-smooth">
                  <s.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="font-heading font-bold text-lg text-foreground mb-2">{s.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Programs & Facilities */}
      <ProgramsFacilities />
      <section id="gallery" className="py-20 lg:py-28 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div>
              <span className="text-sm font-bold text-accent uppercase tracking-wider">
                Campus Gallery
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-foreground mt-2">
                Inside Alset Institutions
              </h2>
            </div>
            <p className="text-muted-foreground max-w-md">
              A glimpse into our learning spaces, classrooms, and student life.
            </p>
          </div>
        </div>
        {galleryLoading ? (
          <div className="flex justify-center items-center h-64 text-muted-foreground gap-3 text-sm">
            <svg className="animate-spin w-5 h-5 text-primary" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
            </svg>
            Loading gallery from Supabase...
          </div>
        ) : galleryItems.length === 0 ? (
          <div className="text-center text-muted-foreground py-16 text-sm">
            No gallery images yet — add some from the{" "}
            <Link to="/admin" className="text-primary hover:underline">Admin Portal</Link>.
          </div>
        ) : (
          <div className="marquee-pause marquee-mask relative w-full overflow-hidden">
            <div className="animate-marquee flex gap-5 w-max">
              {[...galleryItems, ...galleryItems].map((g, i) => (
                <div
                  key={i}
                  className={`flex-shrink-0 w-[280px] sm:w-[340px] lg:w-[380px] aspect-[4/5] rounded-2xl bg-gradient-to-br ${g.tone} shadow-elegant flex items-end p-6 relative overflow-hidden group`}
                >
                  <div className="absolute inset-0 bg-foreground/10 group-hover:bg-foreground/20 transition-smooth" />
                  {g.url && (
                    <img
                      src={g.url}
                      alt={g.label}
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover transition-smooth group-hover:scale-110"
                    />
                  )}
                  <div className="relative text-primary-foreground z-10">
                    <p className="text-xs font-semibold uppercase tracking-wider opacity-80">
                      Photo {(i % galleryItems.length) + 1}
                    </p>
                    <p className="font-heading font-bold text-xl mt-1">{g.label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Reviews */}
      <section id="reviews" className="py-20 lg:py-28 bg-gradient-soft overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-sm font-bold text-accent uppercase tracking-wider">
              Testimonials
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mt-2 mb-4">
              What Parents & Students Say
            </h2>
            <p className="text-muted-foreground">
              Real stories from the Alset community.
            </p>
          </div>
        </div>
        <div className="marquee-pause marquee-mask relative w-full overflow-hidden">
          <div className="animate-marquee-slow flex gap-6 w-max px-3">
            {[...reviews, ...reviews].map((r, i) => (
              <div
                key={i}
                className="flex-shrink-0 w-[320px] sm:w-[380px] bg-card border border-border rounded-2xl p-6 shadow-soft hover:shadow-elegant transition-smooth"
              >
                <div className="flex gap-1 mb-3">
                  {Array.from({ length: r.rating }).map((_, j) => (
                    <Star key={j} className="w-4 h-4 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-foreground leading-relaxed mb-5">"{r.text}"</p>
                <div className="flex items-center gap-3 pt-4 border-t border-border">
                  <div className="w-10 h-10 rounded-full bg-gradient-hero flex items-center justify-center text-primary-foreground font-bold">
                    {r.name.charAt(0)}
                  </div>
                  <div>
                    <div className="font-heading font-semibold text-foreground text-sm">
                      {r.name}
                    </div>
                    <div className="text-xs text-muted-foreground">{r.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 lg:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div ref={contactReveal} className="reveal bg-gradient-hero rounded-3xl p-8 sm:p-12 lg:p-16 shadow-elegant relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full bg-accent/20 blur-3xl" />
            <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-primary-foreground/10 blur-3xl" />
            <div className="relative grid lg:grid-cols-2 gap-10 items-center">
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold text-primary-foreground mb-4">
                  Ready to Begin Your Academic Journey?
                </h2>
                <p className="text-primary-foreground/90 text-lg mb-8">
                  Visit us, call, or book a demo class today. Our team is here every day to guide you.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Button asChild size="lg" variant="secondary" className="shadow-elegant text-base">
                    <a href="tel:+918555865681">
                      <Phone className="w-4 h-4 mr-1" /> Call Now
                    </a>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    className="bg-accent text-accent-foreground hover:bg-accent/90 shadow-elegant text-base"
                  >
                    <a href="tel:+918555865681">Book a Demo Class</a>
                  </Button>
                </div>
              </div>
              <div className="space-y-4">
                {[
                  {
                    icon: MapPin,
                    title: "Visit Us",
                    text: "Beside Swathi Theatre, MP Das Street, Bhavanipuram, Vijayawada",
                  },
                  {
                    icon: Phone,
                    title: "Call Us",
                    text: "+91 85558 65681",
                  },
                  {
                    icon: Clock,
                    title: "Open Hours",
                    text: "Monday – Sunday · 7:00 AM – 11:45 PM",
                  },
                ].map((c) => (
                  <div
                    key={c.title}
                    className="flex items-start gap-4 bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 rounded-2xl p-5"
                  >
                    <div className="w-11 h-11 rounded-xl bg-primary-foreground/20 flex items-center justify-center flex-shrink-0">
                      <c.icon className="w-5 h-5 text-primary-foreground" />
                    </div>
                    <div>
                      <div className="font-heading font-bold text-primary-foreground">
                        {c.title}
                      </div>
                      <div className="text-primary-foreground/85 text-sm mt-0.5">{c.text}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
            {/* Brand Column */}
            <div className="space-y-6">
              <div className="flex items-center gap-2">
                <div className="w-9 h-9 rounded-lg bg-gradient-hero flex items-center justify-center shadow-soft">
                  <GraduationCap className="w-5 h-5 text-primary-foreground" />
                </div>
                <span className="font-heading font-bold text-xl text-foreground">Alset</span>
              </div>
              <p className="text-muted-foreground text-sm leading-relaxed">
                Empowering students in Bhavanipuram, Vijayawada with concept-oriented coaching since 15+ years. Your success is our primary mission.
              </p>
              <div className="flex items-center gap-4">
                {[
                  { icon: Facebook, href: "https://facebook.com/alset" },
                  { icon: Instagram, href: "https://instagram.com/alset" },
                  { icon: Twitter, href: "https://twitter.com/alset" },
                  { icon: Linkedin, href: "https://linkedin.com/company/alset" },
                ].map((s, i) => (
                  <a
                    key={i}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 rounded-full bg-muted flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-smooth"
                  >
                    <s.icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links Column */}
            <div>
              <h4 className="font-heading font-bold text-foreground mb-6">Quick Links</h4>
              <ul className="space-y-4">
                {[
                  { label: "About Us", href: "#about" },
                  { label: "Our Services", href: "#services" },
                  { label: "Study Programs", href: "#programs" },
                  { label: "Gallery", href: "#gallery" },
                  { label: "Admin Portal", to: "/admin" },
                ].map((link) => (
                  <li key={link.label}>
                    {link.to ? (
                      <Link
                        to={link.to}
                        className="text-sm text-muted-foreground hover:text-primary transition-smooth"
                      >
                        {link.label}
                      </Link>
                    ) : (
                      <a
                        href={link.href}
                        className="text-sm text-muted-foreground hover:text-primary transition-smooth"
                      >
                        {link.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* Support Column */}
            <div>
              <h4 className="font-heading font-bold text-foreground mb-6">Follow Us</h4>
              <ul className="space-y-4">
                {[
                  { label: "Our YouTube", icon: Youtube, href: "#" },
                  { label: "Email Newsletter", icon: Mail, href: "#" },
                  { label: "Student Login", icon: CheckCircle2, href: "#" },
                  { label: "Terms & Conditions", icon: CheckCircle2, href: "#" },
                ].map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-smooth"
                    >
                      <link.icon className="w-4 h-4" />
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Column */}
            <div>
              <h4 className="font-heading font-bold text-foreground mb-6">Contact Us</h4>
              <div className="space-y-4 text-sm text-muted-foreground">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-primary flex-shrink-0 mt-1" />
                  <p>Beside Swathi Theatre, MP Das Street, Bhavanipuram, Vijayawada</p>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-primary" />
                  <p>+91 85558 65681</p>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-primary" />
                  <p>Mon - Sun: 7:00 AM - 11:45 PM</p>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-muted-foreground">
              © {new Date().getFullYear()} Alset Educational Institutions. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-xs text-muted-foreground hover:text-primary transition-smooth">Privacy Policy</a>
              <a href="#" className="text-xs text-muted-foreground hover:text-primary transition-smooth">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
