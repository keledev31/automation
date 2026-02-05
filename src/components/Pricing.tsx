import { motion } from "framer-motion"
import { Check } from "lucide-react"

const plans = [
  {
    name: "Starter",
    price: 97,
    description: "Perfect for small teams just getting started",
    features: [
      "Up to 500 leads/month",
      "Basic AI qualification",
      "Email integration",
      "Basic analytics",
      "Email support",
    ],
    cta: "Get Started",
    highlighted: false,
  },
  {
    name: "Professional",
    price: 297,
    description: "For growing businesses with higher lead volume",
    features: [
      "Up to 5,000 leads/month",
      "Advanced AI qualification",
      "Multi-channel messaging (Email, SMS, Chat)",
      "CRM integrations (HubSpot, Sheets)",
      "Advanced analytics & reporting",
      "Priority support",
      "Custom qualification rules",
    ],
    cta: "Get Started",
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For large-scale operations with custom needs",
    features: [
      "Unlimited leads",
      "Enterprise AI models",
      "All integrations included",
      "Dedicated account manager",
      "Custom workflows",
      "24/7 phone support",
      "SLA guarantees",
    ],
    cta: "Contact Sales",
    highlighted: false,
  },
]

export default function Pricing() {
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
            Simple, Transparent Pricing
          </h2>
          <p className="text-xl text-text/70 max-w-2xl mx-auto">
            Choose the perfect plan for your business. Always flexible, no hidden fees.
          </p>
        </motion.div>

        {/* Pricing cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-6"
        >
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className={`rounded-xl overflow-hidden smooth-transition ${
                plan.highlighted ? "md:scale-105 md:shadow-2xl" : ""
              }`}
            >
              <div
                className={`p-8 h-full flex flex-col ${
                  plan.highlighted ? "bg-gradient-to-br from-primary to-accent text-white shadow-2xl" : "bg-white text-text border-2 border-neutral/20"
                }`}
              >
                {/* Badge for popular */}
                {plan.highlighted && (
                  <div className="mb-4">
                    <span className="bg-white/20 text-white px-3 py-1 rounded-full text-sm font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}

                {/* Plan name */}
                <h3
                  className={`text-2xl font-bold mb-2 ${
                    plan.highlighted ? "text-white" : "text-primary"
                  }`}
                >
                  {plan.name}
                </h3>

                {/* Description */}
                <p
                  className={`text-sm mb-6 ${
                    plan.highlighted ? "text-white/80" : "text-text/60"
                  }`}
                >
                  {plan.description}
                </p>

                {/* Price */}
                <div className="mb-6">
                  <span
                    className={`text-4xl font-bold ${
                      plan.highlighted ? "text-white" : "text-primary"
                    }`}
                  >
                    {typeof plan.price === "string"
                      ? plan.price
                      : `$${plan.price}`}
                  </span>
                  {typeof plan.price !== "string" && (
                    <span
                      className={`text-sm ${
                        plan.highlighted ? "text-white/70" : "text-text/60"
                      }`}
                    >
                      /month
                    </span>
                  )}
                </div>

                {/* CTA Button */}
                <button
                  className={`w-full py-3 rounded-lg font-semibold mb-8 smooth-transition mb-8 ${
                    plan.highlighted
                      ? "bg-white text-primary hover:bg-white/90"
                      : "border-2 border-primary text-primary hover:bg-primary hover:text-white"
                  }`}
                >
                  {plan.cta}
                </button>

                {/* Features */}
                <div className="space-y-4 flex-grow">
                  {plan.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-start gap-3">
                      <Check
                        size={20}
                        className={`flex-shrink-0 mt-0.5 ${
                          plan.highlighted ? "text-white" : "text-accent"
                        }`}
                      />
                      <span
                        className={`text-sm ${
                          plan.highlighted ? "text-white/90" : "text-text/70"
                        }`}
                      >
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
