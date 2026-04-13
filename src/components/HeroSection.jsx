import { motion } from "framer-motion"

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_hsl(var(--gold)/0.08)_0%,_transparent_70%)]" />

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, ease: "easeOut" }}>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
            className="text-gold text-sm md:text-base font-medium tracking-[0.3em] uppercase mb-6">
            Welcome to my world
          </motion.p>

          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
            className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-heading font-bold leading-tight mb-6">
            I'm  <span className="text-gradient-gold">Tayyab</span><br />waqas
          </motion.h1>

          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
            className="text-muted-foreground text-base md:text-lg max-w-2xl mx-auto mb-10 leading-relaxed">
            i am Tayyab waqas,a passionate Web Developer and User-friendly Websites.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.a href="#projects" whileHover={{ scale: 1.05, boxShadow: "0 0 30px hsl(43 65% 54% / 0.4)" }} whileTap={{ scale: 0.95 }}
              className="px-8 py-4 bg-gradient-gold rounded-lg font-heading font-semibold text-primary-foreground text-sm tracking-wider uppercase transition-all">
              View My Work
            </motion.a>
            <motion.a href="#contact" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
              className="px-8 py-4 border border-gold/30 rounded-lg font-heading font-semibold text-gold text-sm tracking-wider uppercase hover:bg-gold/10 transition-all">
              contact me
            </motion.a>
          </motion.div>
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2">
          <motion.div animate={{ y: [0, 10, 0] }} transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-10 border-2 border-gold/30 rounded-full flex justify-center">
            <motion.div animate={{ y: [0, 12, 0] }} transition={{ duration: 2, repeat: Infinity }}
              className="w-1.5 h-3 bg-gold rounded-full mt-2" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default HeroSection
