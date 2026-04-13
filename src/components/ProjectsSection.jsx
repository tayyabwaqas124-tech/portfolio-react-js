import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"

const projects = [
  {
    title: "E-Commerce Platform",
    category: "Full Stack",
    description: "A modern e-commerce platform with real-time inventory, payment integration, and admin dashboard.",
    tags: ["React", "Node.js", "Stripe", "MongoDB"],
    color: "from-amber-500/20 to-orange-600/20",
  },
  {
    title: "Social Media Dashboard",
    category: "Frontend",
    description: "Analytics dashboard with real-time data visualization, custom charts, and reporting tools.",
    tags: ["Next.js", "D3.js", "TailwindCSS"],
    color: "from-blue-500/20 to-indigo-600/20",
  },
  {
    title: "AI Chat Application",
    category: "Full Stack",
    description: "Real-time chat application powered by AI with natural language processing capabilities.",
    tags: ["React", "OpenAI", "WebSocket", "Python"],
    color: "from-emerald-500/20 to-teal-600/20",
  },
  {
    title: "Portfolio Builder",
    category: "SaaS",
    description: "Drag-and-drop portfolio builder with custom themes, domains, and SEO optimization.",
    tags: ["JavaScript", "PostgreSQL", "AWS"],
    color: "from-purple-500/20 to-pink-600/20",
  },
]

const ProjectsSection = () => {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-100px" })
  const [hoveredIdx, setHoveredIdx] = useState(null)

  return (
    <section id="projects" className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto" ref={ref}>
        <motion.div initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}
          className="text-center mb-16">
          <p className="text-gold text-sm tracking-[0.3em] uppercase mb-3">My Work</p>
          <h2 className="text-3xl md:text-5xl font-heading font-bold">Featured <span className="text-gradient-gold">Projects</span></h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, i) => (
            <motion.div key={project.title} initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.15 }}
              onMouseEnter={() => setHoveredIdx(i)} onMouseLeave={() => setHoveredIdx(null)}
              className="group relative rounded-2xl bg-surface-2 border border-border overflow-hidden cursor-pointer">
              <div className={`h-48 md:h-56 bg-gradient-to-br ${project.color} relative overflow-hidden`}>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_transparent_30%,_hsl(var(--surface-1))_100%)]" />
                <motion.div animate={hoveredIdx === i ? { scale: 1.1 } : { scale: 1 }} transition={{ duration: 0.4 }}
                  className="absolute inset-0 flex items-center justify-center">
                  <span className="text-6xl font-heading font-bold opacity-10 text-foreground">0{i + 1}</span>
                </motion.div>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs text-gold font-medium tracking-wider uppercase">{project.category}</span>
                  <motion.div animate={hoveredIdx === i ? { x: 0, opacity: 1 } : { x: 10, opacity: 0 }} className="text-gold">→</motion.div>
                </div>
                <h3 className="text-xl font-heading font-semibold text-foreground mb-2 group-hover:text-gold transition-colors">{project.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span key={tag} className="px-3 py-1 rounded-full bg-surface-3 text-xs text-muted-foreground border border-border">{tag}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ProjectsSection
