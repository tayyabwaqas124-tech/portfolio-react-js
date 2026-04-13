import { motion, useInView } from "framer-motion"
import { useRef } from "react"

const skills = [
  { name: "React", level: 95 },
  { name: "JavaScript", level: 92 },
  { name: "Node.js", level: 85 },
  { name: "Next.js", level: 88 },
  { name: "Tailwind CSS", level: 95 },
  { name: "python", level: 80 },
  { name: "laravel", level: 82 },
  { name: "free lancing", level: 60 },
]

const tools = ["Git", "Figma", "VS Code", "AWS", "Firebase", "GraphQL",]

const SkillsSection = () => {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="skills" className="relative py-32 px-6 bg-surface-1">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_hsl(var(--gold)/0.05)_0%,_transparent_50%)]" />
      <div className="max-w-7xl mx-auto relative z-10" ref={ref}>
        <motion.div initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}
          className="text-center mb-16">
          <p className="text-gold text-sm tracking-[0.3em] uppercase mb-3">My Skills</p>
          <h2 className="text-3xl md:text-5xl font-heading font-bold">What I <span className="text-gradient-gold">Bring</span></h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16">
          <div className="space-y-6">
            {skills.map((skill, i) => (
              <motion.div key={skill.name} initial={{ opacity: 0, x: -30 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: i * 0.1 }}>
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium text-foreground">{skill.name}</span>
                  <span className="text-sm text-gold">{skill.level}%</span>
                </div>
                <div className="h-2 bg-surface-3 rounded-full overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={inView ? { width: `${skill.level}%` } : {}}
                    transition={{ duration: 1, delay: 0.3 + i * 0.1, ease: "easeOut" }}
                    className="h-full bg-gradient-gold rounded-full glow-gold-sm" />
                </div>
              </motion.div>
            ))}
          </div>

          <div>
            <h3 className="text-xl font-heading font-semibold mb-6 text-foreground">Tools & Technologies</h3>
            <div className="grid grid-cols-2 gap-4">
              {tools.map((tool, i) => (
                <motion.div key={tool} initial={{ opacity: 0, scale: 0.8 }} animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.3 + i * 0.08 }} whileHover={{ scale: 1.05 }}
                  className="p-4 rounded-xl bg-surface-2 border border-border text-center text-sm font-medium text-muted-foreground hover:text-gold hover:border-gold/30 transition-all cursor-default">
                  {tool}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default SkillsSection
