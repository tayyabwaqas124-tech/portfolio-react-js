import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"

const ContactSection = () => {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: "-100px" })
  const [formData, setFormData] = useState({ name: "", email: "", message: "" })

  const handleSubmit = (e) => {
    e.preventDefault()
    alert("Message sent! (Demo)")
    setFormData({ name: "", email: "", message: "" })
  }

  return (
    <section id="contact" className="relative py-32 px-6 bg-surface-1">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_hsl(var(--gold)/0.05)_0%,_transparent_50%)]" />
      <div className="max-w-4xl mx-auto relative z-10" ref={ref}>
        <motion.div initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}
          className="text-center mb-16">
          <p className="text-gold text-sm tracking-[0.3em] uppercase mb-3">Get In Touch</p>
          <h2 className="text-3xl md:text-5xl font-heading font-bold">Let's <span className="text-gradient-gold">Connect</span></h2>
        </motion.div>

        <motion.form onSubmit={handleSubmit} initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="text-sm text-muted-foreground mb-2 block">Name</label>
              <input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-surface-2 border border-border text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/20 transition-all"
                placeholder="Your name" required />
            </div>
            <div>
              <label className="text-sm text-muted-foreground mb-2 block">Email</label>
              <input type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-surface-2 border border-border text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/20 transition-all"
                placeholder="your@email.com" required />
            </div>
          </div>
          <div>
            <label className="text-sm text-muted-foreground mb-2 block">Message</label>
            <textarea value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} rows={6}
              className="w-full px-4 py-3 rounded-xl bg-surface-2 border border-border text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/20 transition-all resize-none"
              placeholder="Tell me about your project..." required />
          </div>
          <motion.button type="submit" whileHover={{ scale: 1.02, boxShadow: "0 0 30px hsl(43 65% 54% / 0.3)" }} whileTap={{ scale: 0.98 }}
            className="w-full py-4 bg-gradient-gold rounded-xl font-heading font-semibold text-primary-foreground text-sm tracking-wider uppercase transition-all">
            Send Message
          </motion.button>
        </motion.form>

        <motion.div initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}} transition={{ delay: 0.5 }}
          className="flex justify-center gap-6 mt-12">
          {["GitHub", "LinkedIn", "Twitter", "Dribbble"].map((social) => (
            <motion.a key={social} href="#" whileHover={{ y: -3 }}
              className="text-muted-foreground text-sm hover:text-gold transition-colors">{social}</motion.a>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default ContactSection
