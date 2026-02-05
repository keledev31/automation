import { motion } from "framer-motion"
import { ArrowRight, Mail, Twitter } from "lucide-react"

export default function Footer() {
  return (
    <footer className="bg-primary text-white">
      {/* CTA Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="section-spacing border-b border-white/10"
      >
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Transform Your Lead Process?
          </h2>
          <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
            Start automating, qualifying, and converting leads today. Get a personalized demo.
          </p>
          <button className="button-primary flex items-center gap-2 mx-auto">
            Get Started Now
            <ArrowRight size={20} />
          </button>
        </div>
      </motion.section>

      {/* Footer content */}
      <div className="section-spacing">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            {/* Brand */}
            <div>
              <h3 className="text-2xl font-bold mb-4">Lead Automation</h3>
              <p className="text-white/70">
                Capture, qualify, and convert leads with AI-powered automation.
              </p>
            </div>

            {/* Product links */}
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-white/70">
                <li>
                  <a href="#features" className="hover:text-white smooth-transition">
                    Features
                  </a>
                </li>
                <li>
                  <a href="#how-it-works" className="hover:text-white smooth-transition">
                    How It Works
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="hover:text-white smooth-transition">
                    Pricing
                  </a>
                </li>
              </ul>
            </div>

            {/* Company links */}
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-white/70">
                <li>
                  <a href="#" className="hover:text-white smooth-transition">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white smooth-transition">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white smooth-transition">
                    Privacy
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="font-semibold mb-4">Get in Touch</h4>
              <ul className="space-y-3">
                <li>
                  <a
                    href="mailto:info@youragency.com"
                    className="flex items-center gap-2 text-white/70 hover:text-white smooth-transition"
                  >
                    <Mail size={18} />
                    <span>info@youragency.com</span>
                  </a>
                </li>
                <li>
                  <a
                    href="https://twitter.com/yourhandle"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-white/70 hover:text-white smooth-transition"
                  >
                    <Twitter size={18} />
                    <span>@yourhandle</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/60 text-sm">
              © 2026 Lead Automation Agency. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-white/60 hover:text-white text-sm smooth-transition">
                Terms
              </a>
              <a href="#" className="text-white/60 hover:text-white text-sm smooth-transition">
                Privacy
              </a>
              <a href="#" className="text-white/60 hover:text-white text-sm smooth-transition">
                Cookies
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
