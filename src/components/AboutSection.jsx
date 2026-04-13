import { motion, useInView } from "framer-motion"
import { useRef } from "react"

const stats = [
  { number: "5+", label: "Years Experience" },
  { number: "50+", label: "Projects Completed" },
  { number: "30+", label: "Happy Clients" },
  { number: "10+", label: "Awards Won" },
]

const AboutSection = () => {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="about" className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto" ref={ref}>
        <motion.div initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}
          className="text-center mb-16">
          <p className="text-gold text-sm tracking-[0.3em] uppercase mb-3">About Me</p>
          <h2 className="text-3xl md:text-5xl font-heading font-bold">
            Turning Vision Into <span className="text-gradient-gold">Reality</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, x: -40 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, delay: 0.2 }}>
            <div className="relative">
              <div className="w-full aspect-square rounded-2xl bg-surface-2 border border-border overflow-hidden relative">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,_hsl(var(--gold)/0.15),_transparent_60%)]" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-8xl font-heading font-bold text-gradient-gold opacity-20">&lt;/&gt;</div>
                </div>
              </div>
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-gold rounded-xl glow-gold flex items-center justify-center">
                <span className="text-primary-foreground font-heading font-bold text-xl">5+</span>
              </div>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 40 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-6">
            <p className="text-muted-foreground leading-relaxed text-base md:text-lg">
              I'm a passionate full-stack developer, building modern web applications. I specialize in creating beautiful, performant, and user-friendly digital experiences.
            </p>
            <p className="text-muted-foreground leading-relaxed text-base md:text-lg">
              My approach combines clean code principles with creative design thinking, ensuring every project not only works flawlessly but also looks stunning.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-4">
              {stats.map((stat, i) => (
                <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.4 + i * 0.1 }}
                  className="p-4 rounded-xl bg-surface-2 border border-border hover:border-gold/30 transition-colors group">
                  <div className="text-2xl md:text-3xl font-heading font-bold text-gold">{stat.number}</div>
                  <div className="text-muted-foreground text-xs md:text-sm mt-1">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default AboutSection
