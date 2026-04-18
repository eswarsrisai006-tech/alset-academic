import {
  Atom,
  Calculator,
  FlaskConical,
  Laptop2,
  Globe2,
  Palette,
  BookOpen,
  Microscope,
  Landmark,
  Briefcase,
  Cog,
  Sigma,
  GraduationCap,
  Trophy,
  Languages,
  School,
  Monitor,
  Home,
  Users,
  UserCheck,
  FileText,
  ClipboardList,
  HelpCircle,
  MessageSquare,
  HeartHandshake,
  Gauge,
  Library,
  Pencil,
  Camera,
  Droplets,
  Stethoscope,
  Inbox,
  Car,
  Wifi,
  Sofa,
  ShieldCheck,
  CheckCircle2,
  type LucideIcon,
} from "lucide-react";
import { useState } from "react";
import { useParallax } from "@/hooks/use-parallax";

const subjects: { name: string; icon: LucideIcon }[] = [
  { name: "Biology", icon: Microscope },
  { name: "Accounts", icon: Briefcase },
  { name: "Chemistry", icon: FlaskConical },
  { name: "Computer Science", icon: Laptop2 },
  { name: "Geography", icon: Globe2 },
  { name: "Arts", icon: Palette },
  { name: "Maths", icon: Calculator },
  { name: "Physics", icon: Atom },
  { name: "History", icon: Landmark },
  { name: "Science", icon: FlaskConical },
  { name: "Social Science", icon: BookOpen },
  { name: "Commerce", icon: Briefcase },
  { name: "Engineering", icon: Cog },
  { name: "Engineering Maths", icon: Sigma },
  { name: "General Studies", icon: BookOpen },
];

const exams = ["EAMCET", "IIT JEE", "NEET", "SSC", "IBPS", "IAS", "Railway", "IELTS"];
const languages = ["English", "Telugu", "Hindi", "Sanskrit"];
const higherEd = ["B.Com", "B.Sc", "B.Tech"];

const formats: { name: string; icon: LucideIcon; desc: string }[] = [
  { name: "Offline Classes", icon: School, desc: "On-campus classroom learning" },
  { name: "Online Classes", icon: Monitor, desc: "Live virtual sessions" },
  { name: "Home Tuition", icon: Home, desc: "Personalized at-home coaching" },
];

const facilities: { name: string; icon: LucideIcon }[] = [
  { name: "Printed Notes", icon: FileText },
  { name: "Test Series", icon: ClipboardList },
  { name: "Doubt Sessions", icon: HelpCircle },
  { name: "Parent Interaction", icon: MessageSquare },
  { name: "Counselling", icon: HeartHandshake },
  { name: "Performance Tests", icon: Gauge },
  { name: "Study Materials", icon: BookOpen },
  { name: "Library", icon: Library },
  { name: "Mock Tests", icon: Pencil },
  { name: "CCTV Surveillance", icon: Camera },
  { name: "Drinking Water", icon: Droplets },
  { name: "First Aid", icon: Stethoscope },
  { name: "Complaint Box", icon: Inbox },
];

const amenities: { name: string; icon: LucideIcon }[] = [
  { name: "Parking Available", icon: Car },
  { name: "WiFi", icon: Wifi },
  { name: "Seating Area", icon: Sofa },
];

const tabs = [
  { id: "subjects", label: "Subjects" },
  { id: "exams", label: "Competitive Exams" },
  { id: "formats", label: "Learning Formats" },
  { id: "facilities", label: "Facilities" },
] as const;

type TabId = (typeof tabs)[number]["id"];

export function ProgramsFacilities() {
  const [active, setActive] = useState<TabId>("subjects");
  const blob1 = useParallax<HTMLDivElement>(0.4);
  const blob2 = useParallax<HTMLDivElement>(-0.3);

  return (
    <section id="programs" className="relative py-20 lg:py-28 overflow-hidden">
      {/* Parallax decorative blobs */}
      <div
        ref={blob1}
        className="pointer-events-none absolute -top-20 -left-32 w-[28rem] h-[28rem] rounded-full bg-primary/10 blur-3xl"
      />
      <div
        ref={blob2}
        className="pointer-events-none absolute top-40 -right-32 w-[32rem] h-[32rem] rounded-full bg-accent/15 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-sm font-bold text-accent uppercase tracking-wider">
            Programs & Facilities
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mt-2 mb-4">
            Academic Programs & Facilities
          </h2>
          <p className="text-muted-foreground text-lg">
            A complete learning ecosystem — from subjects and exam coaching to facilities and care.
          </p>
        </div>

        {/* Classes Covered banner */}
        <div className="mb-12 bg-gradient-hero rounded-2xl p-6 sm:p-8 shadow-elegant flex flex-col sm:flex-row items-center justify-between gap-4 text-primary-foreground">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-xl bg-primary-foreground/15 flex items-center justify-center">
              <GraduationCap className="w-7 h-7" />
            </div>
            <div>
              <div className="text-xs uppercase tracking-wider opacity-80">Classes Covered</div>
              <div className="font-heading font-bold text-xl sm:text-2xl">
                Classes 1 to 12
              </div>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 justify-center">
            {["CBSE", "ICSE", "State Board"].map((b) => (
              <span
                key={b}
                className="px-4 py-1.5 rounded-full bg-primary-foreground/15 backdrop-blur-sm text-sm font-semibold border border-primary-foreground/20"
              >
                {b}
              </span>
            ))}
          </div>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 justify-center mb-10">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setActive(t.id)}
              className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-smooth border ${
                active === t.id
                  ? "bg-primary text-primary-foreground border-primary shadow-soft"
                  : "bg-card text-muted-foreground border-border hover:text-primary hover:border-primary/40"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Tab Panels */}
        <div className="min-h-[300px]">
          {active === "subjects" && (
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 animate-fade-up">
              {subjects.map((s) => (
                <div
                  key={s.name}
                  className="group bg-card border border-border rounded-xl p-4 flex items-center gap-3 hover:shadow-soft hover:border-primary/30 hover:-translate-y-0.5 transition-smooth"
                >
                  <div className="w-9 h-9 rounded-lg bg-primary/10 text-primary flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-smooth">
                    <s.icon className="w-4 h-4" />
                  </div>
                  <span className="font-medium text-sm text-foreground">{s.name}</span>
                </div>
              ))}
            </div>
          )}

          {active === "exams" && (
            <div className="space-y-8 animate-fade-up">
              <div>
                <h3 className="font-heading font-bold text-lg text-foreground mb-4 flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-accent" /> Competitive Exam Coaching
                </h3>
                <div className="flex flex-wrap gap-3">
                  {exams.map((e) => (
                    <span
                      key={e}
                      className="px-5 py-2.5 rounded-xl bg-gradient-accent text-accent-foreground font-bold text-sm shadow-soft hover:shadow-elegant hover:-translate-y-0.5 transition-smooth"
                    >
                      {e}
                    </span>
                  ))}
                </div>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-card border border-border rounded-2xl p-6 shadow-soft">
                  <h3 className="font-heading font-bold text-lg text-foreground mb-4 flex items-center gap-2">
                    <Languages className="w-5 h-5 text-primary" /> Languages
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {languages.map((l) => (
                      <span
                        key={l}
                        className="px-4 py-1.5 rounded-full bg-primary/10 text-primary font-semibold text-sm"
                      >
                        {l}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="bg-card border border-border rounded-2xl p-6 shadow-soft">
                  <h3 className="font-heading font-bold text-lg text-foreground mb-4 flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-success" /> Higher Education Support
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {higherEd.map((h) => (
                      <span
                        key={h}
                        className="px-4 py-1.5 rounded-full bg-success/15 text-success font-semibold text-sm"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {active === "formats" && (
            <div className="space-y-8 animate-fade-up">
              <div className="grid sm:grid-cols-3 gap-5">
                {formats.map((f) => (
                  <div
                    key={f.name}
                    className="group bg-card border border-border rounded-2xl p-6 shadow-soft hover:shadow-elegant hover:-translate-y-1 transition-smooth"
                  >
                    <div className="w-12 h-12 rounded-xl bg-gradient-hero flex items-center justify-center mb-4 group-hover:scale-110 transition-smooth">
                      <f.icon className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <h4 className="font-heading font-bold text-foreground mb-1">{f.name}</h4>
                    <p className="text-sm text-muted-foreground">{f.desc}</p>
                  </div>
                ))}
              </div>

              {/* Student Strength & Results */}
              <div className="bg-gradient-soft border border-border rounded-2xl p-6 sm:p-8">
                <div className="flex items-center gap-2 mb-5">
                  <Users className="w-5 h-5 text-primary" />
                  <h3 className="font-heading font-bold text-lg text-foreground">
                    Student Strength & Results
                  </h3>
                </div>
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { v: "5", l: "Students per batch" },
                    { v: "5:1", l: "Student-teacher ratio" },
                    { v: "300+", l: "Students enrolled" },
                    { v: "285+", l: "Successful students" },
                  ].map((s) => (
                    <div
                      key={s.l}
                      className="bg-card rounded-xl p-4 border border-border text-center"
                    >
                      <div className="text-2xl sm:text-3xl font-heading font-extrabold text-primary">
                        {s.v}
                      </div>
                      <div className="text-xs text-muted-foreground mt-1">{s.l}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {active === "facilities" && (
            <div className="space-y-8 animate-fade-up">
              <div>
                <h3 className="font-heading font-bold text-lg text-foreground mb-4 flex items-center gap-2">
                  <UserCheck className="w-5 h-5 text-primary" /> Facilities & Support
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                  {facilities.map((f) => (
                    <div
                      key={f.name}
                      className="group bg-card border border-border rounded-xl p-4 flex items-center gap-3 hover:border-primary/30 hover:shadow-soft transition-smooth"
                    >
                      <div className="w-9 h-9 rounded-lg bg-accent/15 text-accent flex items-center justify-center flex-shrink-0">
                        <f.icon className="w-4 h-4" />
                      </div>
                      <span className="text-sm font-medium text-foreground">{f.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-card border border-border rounded-2xl p-6 shadow-soft">
                  <h3 className="font-heading font-bold text-lg text-foreground mb-4">
                    Amenities
                  </h3>
                  <div className="space-y-2">
                    {amenities.map((a) => (
                      <div key={a.name} className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                          <a.icon className="w-4 h-4" />
                        </div>
                        <span className="text-foreground font-medium">{a.name}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-gradient-hero rounded-2xl p-6 shadow-elegant text-primary-foreground relative overflow-hidden">
                  <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-accent/30 blur-2xl" />
                  <div className="relative">
                    <div className="flex items-center gap-2 mb-3">
                      <ShieldCheck className="w-6 h-6" />
                      <span className="text-xs font-bold uppercase tracking-wider opacity-90">
                        Our Policy
                      </span>
                    </div>
                    <h3 className="font-heading font-extrabold text-2xl mb-2">
                      100% Fee Refund Policy
                    </h3>
                    <p className="text-primary-foreground/90 text-sm mb-4">
                      We stand behind our teaching quality with a full refund guarantee.
                    </p>
                    <div className="flex items-start gap-2 text-sm bg-primary-foreground/10 rounded-lg p-3 border border-primary-foreground/20">
                      <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0" />
                      <span>Conditions apply. Speak to our team for full details.</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
