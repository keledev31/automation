import { motion } from "framer-motion"
import { ArrowRight, MessageCircle, Brain, Zap, CheckCircle } from "lucide-react"

const steps = [
  {
    number: 1,
    title: "Install Chat Widget",
    description: "Deploy our chat widget on your website to start capturing lead information instantly.",
    icon: MessageCircle,
  },
  {
    number: 2,
    title: "AI Qualification",
    description: "Our AI engine automatically analyzes and groups leads into hot, warm, and cold categories.",
    icon: Brain,
  },
  {
    number: 3,
    title: "Personalized Nurturing",
    description: "Send AI-crafted, personalized messages via email, SMS, or chat based on lead tags.",
    icon: Zap,
  },
  {
    number: 4,
    title: "Convert & Track",
    description: "Auto-book appointments and monitor conversion metrics in real-time.",
    icon: CheckCircle,
  },
]

export default function HowItWorks() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7 },
    },
  }

  return (
    <section className="section-spacing bg-white">
      <div className="max-w-6xl mx-auto">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            How It Works
          </h2>
          <p className="text-xl text-text/70 max-w-2xl mx-auto">
            Get up and running in four simple steps
          </p>
        </motion.div>

        {/* Timeline */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="relative"
        >
          {/* Connection line (hidden on mobile) */}
          <div className="hidden lg:block absolute top-32 left-0 right-0 h-1 bg-gradient-to-r from-primary via-accent to-primary" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => {
              const Icon = step.icon
              return (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="relative"
                >
                  {/* Step card */}
                  <div className="bg-neutral rounded-xl p-8 border-2 border-transparent hover:border-accent smooth-transition hover:shadow-lg h-full">
                    {/* Number badge */}
                    <div className="absolute -top-6 left-8 w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
                      {step.number}
                    </div>

                    {/* Icon */}
                    <div className="mt-6 mb-6">
                      <div className="w-14 h-14 bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg flex items-center justify-center">
                        <Icon size={28} className="text-primary" />
                      </div>
                    </div>

                    {/* Title and description */}
                    <h3 className="text-xl font-bold text-primary mb-3">
                      {step.title}
                    </h3>
                    <p className="text-text/70 text-sm leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Arrow (hidden on last item and mobile) */}
                  {index < steps.length - 1 && (
                    <div className="hidden lg:flex absolute -right-6 top-32 transform translate-x-1/2">
                      <ArrowRight size={28} className="text-accent" />
                    </div>
                  )}
                </motion.div>
              )
            })}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
