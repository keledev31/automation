import { motion } from "framer-motion"
import {
  MessageCircle,
  Brain,
  Zap,
  Code2,
  Calendar,
  BarChart3,
} from "lucide-react"

const features = [
  {
    icon: MessageCircle,
    title: "Lead Capture via Chat Widgets",
    description: "Embed chat widgets on your website to capture visitor information in real-time.",
    color: "bg-blue-100",
  },
  {
    icon: Brain,
    title: "AI-Driven Qualification",
    description: "Let AI analyze and group leads into hot, warm, and cold categories based on custom criteria.",
    color: "bg-green-100",
  },
  {
    icon: Zap,
    title: "Personalized AI Communication",
    description: "Send tailored messages via email, SMS, or chat using Claude or OpenAI integration.",
    color: "bg-yellow-100",
  },
  {
    icon: Code2,
    title: "Smart Integrations",
    description: "Connect seamlessly with Zapier, HubSpot, Google Sheets, and your favorite tools.",
    color: "bg-purple-100",
  },
  {
    icon: Calendar,
    title: "Automated Scheduling",
    description: "Integrate with Calendly to auto-book appointments directly from qualified leads.",
    color: "bg-pink-100",
  },
  {
    icon: BarChart3,
    title: "Multi-Channel Messaging",
    description: "Leverage Twilio, Mailchimp, and more for unified communication at scale.",
    color: "bg-indigo-100",
  },
]

export default function Features() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <section className="section-spacing bg-neutral">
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
            Powerful Features
          </h2>
          <p className="text-xl text-text/70 max-w-2xl mx-auto">
            Everything you need to automate, qualify, and nurture leads at scale
          </p>
        </motion.div>

        {/* Features grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="hover-lift group"
              >
                <div className="bg-white rounded-xl p-8 shadow-lg h-full border border-neutral/20">
                  {/* Icon */}
                  <div className={`${feature.color} w-16 h-16 rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 smooth-transition`}>
                    <Icon size={28} className="text-primary" />
                  </div>

                  {/* Title and description */}
                  <h3 className="text-xl font-bold text-primary mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-text/70">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
