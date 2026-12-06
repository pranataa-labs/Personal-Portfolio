import { motion } from "framer-motion"
import InkOrbitFeatures from "@/components/ui/ink-orbit-features"
import { useTheme } from "@/hooks/use-theme"
import { SectionLabel } from "@/components/motion"

export function InkOrbitSection() {
  const { theme } = useTheme()

  return (
    <section id="features" className="py-20 md:py-28 border-b border-border bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <SectionLabel index="01">TOOLS & PRACTICE WORKFLOW</SectionLabel>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-3 flex flex-col md:flex-row md:items-end justify-between gap-4"
        >
          <div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground">
              Practice Workflow & Experiments
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base mt-2 max-w-xl">
              A look at the tools, coding habits, and small experiments I use while learning web development and machine learning.
            </p>
          </div>

          <div className="font-mono text-xs text-muted-foreground border border-border px-3 py-1.5 rounded-md bg-secondary/50 self-start md:self-auto">
            <span>LEARNING LAB NOTES</span>
          </div>
        </motion.div>
      </div>

      {/* 21st DEV Ink Orbit Component */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <InkOrbitFeatures
          theme={theme}
          brand="PRANATAA LABS"
          tag="STUDY NOTES"
          title="Learning *Web & ML* Step by Step"
          collaboration={{
            title: "Git Habits & Pairing",
            description:
              "Practicing clean Conventional Commits, branches, and pull requests with a secondary account to build good version-control habits.",
          }}
          reports={{
            title: "Notes & Changelogs",
            description:
              "Keeping simple commit histories and notes with commitlint and git-cliff to track what I built and fixed.",
          }}
          integrations={{
            title: "Tools I Practice With",
            description:
              "Trying out web APIs, WebSockets, payment sandboxes, and Python/Gemini tools across small learning projects.",
            tools: ["Laravel", "React", "Python", "MySQL"],
          }}
          insights={{
            title: "Steady Progress Over Time",
            description:
              "Tracking small improvements across my practice repositories as I learn testing, typing, and debugging.",
            values: [35, 42, 48, 55, 62, 70, 78, 85, 91, 95, 98, 100],
            forecastFrom: 8,
          }}
          team={[
            "Aria Sastra · Learner",
            "Aria Dev · Practice Pair",
            "GitHub · PR Workflow",
            "Web · Laravel & React",
            "ML · Python & Data",
          ]}
          className="rounded-2xl border border-border overflow-hidden shadow-xs"
        />
      </div>
    </section>
  )
}
