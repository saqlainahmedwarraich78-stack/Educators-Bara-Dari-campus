import { motion } from "framer-motion";
import { Award, Heart, BookOpen, Globe } from "lucide-react";
import SectionHeader from "./SectionHeader";

const VALUES = [
  {
    icon: Award,
    title: "Academic Excellence",
    body: "Rigorous, internationally-benchmarked curricula that challenge students to reach their fullest intellectual potential.",
  },
  {
    icon: Heart,
    title: "Character Building",
    body: "Moral integrity, civic responsibility, and empathy are woven into every lesson — education beyond the textbook.",
  },
  {
    icon: BookOpen,
    title: "Hifz-ul-Quran",
    body: "A dedicated Shu'ba-e-Hifz programme allowing students to memorise the Holy Quran while continuing full academic studies.",
  },
  {
    icon: Globe,
    title: "Modern Pedagogy",
    body: "STEAM-based learning, digital classrooms, and project-based inquiry foster the 21st-century skills every graduate needs.",
  },
];

const TIMELINE = [
  { year: "2011", event: "Campus founded in Bara Dari, Gujrat under The Educators network." },
  { year: "2014", event: "Shu'ba-e-Hifz programme launched — first of its kind in the city." },
  { year: "2017", event: "New science & computer lab block inaugurated." },
  { year: "2020", event: "Introduced digital classrooms and blended-learning infrastructure." },
  { year: "2024", event: "Awarded regional excellence recognition by The Educators board." },
];

export default function About() {
  return (
    <section id="about" className="bg-cream overflow-hidden">
      <div className="section">
        {/* ── Top grid ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left — header + body */}
          <div className="space-y-8">
            <SectionHeader
              eyebrow="Our Story"
              title={<>Quality Education<br />for <em>All</em></>}
              subtitle="Since 2011, The Educators Bara Dari Campus has been the cornerstone of quality schooling in Gujrat — delivering the Beaconhouse standard to every family, regardless of background."
            />

            <div className="space-y-4 text-slate-600 font-body text-base leading-relaxed">
              <p>
                As a proud project of <strong className="text-navy-500">Beaconhouse School System</strong>,
                The Educators was established with one mission: to make world-class education
                accessible across Pakistan. Our Bara Dari Campus brings that mission home
                to the heart of Gujrat.
              </p>
              <p>
                From Pre-School Montessori through Matric, our students are guided by
                highly trained educators who combine modern pedagogy with the timeless
                values that define Pakistan's finest educational tradition.
              </p>
            </div>

            {/* Signature badge */}
            <div className="inline-flex items-center gap-4 border-l-4 border-maroon-500 pl-5 py-2">
              <div>
                <p className="font-display text-lg text-navy-500 font-semibold">
                  "Nurturing Potential. Shaping Futures."
                </p>
                <p className="font-body text-xs text-slate-400 tracking-wide mt-1">
                  — The Educators, Bara Dari Campus
                </p>
              </div>
            </div>
          </div>

          {/* Right — visual panel */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            {/* Main card */}
            <div className="relative bg-navy-500 p-10 overflow-hidden">
              {/* Decorative circles */}
              <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-navy-400/20" />
              <div className="absolute -bottom-8 -left-8 w-48 h-48 rounded-full bg-maroon-500/10" />

              <div className="relative z-10">
                <p className="font-accent text-gold text-xs tracking-[0.25em] uppercase mb-3">
                  Beaconhouse Legacy
                </p>
                <p className="font-display text-white text-2xl leading-snug mb-6">
                  Part of Pakistan's largest and most trusted school network.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    ["200+", "Campuses Nationwide"],
                    ["2011", "Established in Gujrat"],
                    ["Pre-School", "to Matric"],
                    ["STEM + Hifz", "Dual Programme"],
                  ].map(([val, lab]) => (
                    <div key={lab} className="bg-white/8 p-4">
                      <p className="font-display text-gold text-2xl font-semibold">{val}</p>
                      <p className="font-body text-white/60 text-xs mt-1 leading-snug">{lab}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Floating accent tag */}
            <div className="absolute -bottom-5 -left-5 bg-maroon-500 px-5 py-3 shadow-lg">
              <p className="font-body text-white text-xs tracking-widest uppercase font-semibold">
                Est. 2011 · Gujrat, Punjab
              </p>
            </div>
          </motion.div>
        </div>

        {/* ── Values grid ── */}
        <div className="mt-24">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map(({ icon: Icon, title, body }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="card group p-7 space-y-4"
              >
                <div className="w-12 h-12 bg-navy-50 flex items-center justify-center
                                group-hover:bg-navy-500 transition-colors duration-300">
                  <Icon size={22} className="text-navy-500 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="font-display text-xl text-navy-500 font-semibold">{title}</h3>
                <p className="font-body text-sm text-slate-500 leading-relaxed">{body}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ── Timeline ── */}
        <div className="mt-24">
          <SectionHeader
            eyebrow="Our Journey"
            title="A Decade of Impact"
            subtitle="Key milestones that have shaped The Educators Bara Dari Campus."
          />

          <div className="mt-12 relative">
            {/* Vertical rule */}
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-navy-500/15 -translate-x-1/2" />

            <div className="space-y-10">
              {TIMELINE.map(({ year, event }, i) => (
                <motion.div
                  key={year}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className={`relative flex items-start gap-6
                    md:w-[calc(50%-2rem)]
                    ${i % 2 === 0 ? "md:ml-0 md:mr-auto md:pr-12" : "md:ml-auto md:pl-12"}`}
                >
                  {/* Dot */}
                  <div className={`absolute w-3.5 h-3.5 rounded-full bg-maroon-500 border-2 border-white shadow
                    top-1.5 left-[16.5px] md:left-auto
                    ${i % 2 === 0 ? "md:-right-[1.95rem]" : "md:-left-[1.95rem]"}`} />

                  <div className="ml-12 md:ml-0 bg-white border border-slate-100 shadow-sm p-5 flex-1">
                    <span className="font-accent text-maroon-500 text-sm font-semibold tracking-wider">
                      {year}
                    </span>
                    <p className="font-body text-slate-600 text-sm leading-relaxed mt-1">
                      {event}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
