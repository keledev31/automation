import { motion } from "framer-motion"
import { ArrowRight, MessageSquare, Zap, BarChart3 } from "lucide-react"

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-16 md:pt-0 md:pb-0">
      {/* Background gradient */}
      <div className="absolute inset-0 gradient-hero -z-10" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-6xl mx-auto px-4 md:px-8 w-full">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="text-center"
        >
          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight"
          >
            Automate Your Leads:
            <span className="block text-accent mt-2">Capture, Qualify, and Convert</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto mb-8"
          >
            Set up automated systems to capture user details, group leads into hot, warm, and cold categories, and nurture them with personalized AI-driven communication—all seamlessly integrated.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
          >
            <button className="button-primary flex items-center gap-2 w-full sm:w-auto justify-center">
              Get Started
              <ArrowRight size={20} />
            </button>
            <button className="button-secondary w-full sm:w-auto">
              Book a Demo
            </button>
          </motion.div>

          {/* Feature badges */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center flex-wrap"
          >
            <div className="flex items-center gap-2 text-white/80">
              <Zap size={20} className="text-accent" />
              <span>AI-Powered Qualification</span>
            </div>
            <div className="flex items-center gap-2 text-white/80">
              <MessageSquare size={20} className="text-accent" />
              <span>Multi-Channel Communication</span>
            </div>
            <div className="flex items-center gap-2 text-white/80">
              <BarChart3 size={20} className="text-accent" />
              <span>Real-Time Analytics</span>
            </div>
          </motion.div>

          {/* Chat widget placeholder comment */}
          {/* TODO: Embed Tidio widget or similar chat solution here for live lead capture */}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center">
          <div className="w-1 h-2 bg-white rounded-full mt-2" />
        </div>
      </motion.div>
    </section>
  )
}
