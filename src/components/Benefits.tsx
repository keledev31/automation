import { motion } from "framer-motion"
import { Check, Star } from "lucide-react"

const benefits = [
  "Save 20+ hours per week on manual lead qualification",
  "Increase conversion rates by 40% with personalized AI messaging",
  "Scale your business without adding team members",
  "Real-time lead scoring and prioritization",
  "Multi-channel communication from a single platform",
  "Automatic appointment booking and follow-ups",
  "Detailed analytics and ROI tracking",
  "Seamless integration with your existing tools",
]

const testimonials = [
  {
    name: "Sarah Chen",
    company: "Tech Ventures Co.",
    quote:
      "This platform transformed how we manage leads. We've cut our qualification time in half while improving conversion rates.",
    avatar: "SC",
    rating: 5,
  },
  {
    name: "Marcus Rodriguez",
    company: "Growth Agency",
    quote:
      "The AI-driven personalization is incredible. Our clients feel heard, and our team can focus on closing deals instead of follow-ups.",
    avatar: "MR",
    rating: 5,
  },
  {
    name: "Emily Thompson",
    company: "B2B Solutions Ltd.",
    quote:
      "The integrations with our CRM and scheduling tools made implementation seamless. Best investment for our sales team this year.",
    avatar: "ET",
    rating: 5,
  },
]

export default function Benefits() {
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
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  }

  return (
    <>
      {/* Benefits Section */}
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
              Why Choose Us
            </h2>
            <p className="text-xl text-text/70 max-w-2xl mx-auto">
              Experience measurable improvements in lead quality and conversion
            </p>
          </motion.div>

          {/* Benefits grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="flex items-start gap-4 bg-white p-6 rounded-lg border border-neutral/20"
              >
                <Check size={24} className="text-accent flex-shrink-0 mt-1" />
                <span className="text-text text-lg">{benefit}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Testimonials Section */}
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
              What Our Clients Say
            </h2>
            <p className="text-xl text-text/70 max-w-2xl mx-auto">
              Join hundreds of agencies and businesses transforming their lead processes
            </p>
          </motion.div>

          {/* Testimonials grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                className="hover-lift"
              >
                <div className="bg-neutral rounded-xl p-8 shadow-lg h-full border border-neutral/20">
                  {/* Stars */}
                  <div className="flex gap-1 mb-4">
                    {Array(testimonial.rating)
                      .fill(0)
                      .map((_, i) => (
                        <Star
                          key={i}
                          size={18}
                          className="text-accent fill-accent"
                        />
                      ))}
                  </div>

                  {/* Quote */}
                  <p className="text-text/80 mb-6 italic">
                    "{testimonial.quote}"
                  </p>

                  {/* Author */}
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center text-white font-bold text-sm">
                      {testimonial.avatar}
                    </div>
                    <div>
                      <p className="font-bold text-primary">
                        {testimonial.name}
                      </p>
                      <p className="text-sm text-text/60">
                        {testimonial.company}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  )
}
