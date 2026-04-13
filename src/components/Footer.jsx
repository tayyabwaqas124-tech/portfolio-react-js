import { motion } from "framer-motion"

const Footer = () => (
  <footer className="py-8 px-6 border-t border-border bg-background">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
      <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="text-muted-foreground text-sm">
        © 2026 Portfolio. All rights reserved.
      </motion.p>
      <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="text-muted-foreground text-sm">
        Designed & Built with ❤️
      </motion.p>
    </div>
  </footer>
)

export default Footer
