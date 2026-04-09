"use client"

import { motion } from "framer-motion"
import { Shield, Clock, Award, Users, Stethoscope, HeartHandshake } from "lucide-react"

export default function WhyChooseUs() {
  const reasons = [
    {
      icon: Shield,
      title: "Safety First",
      description: "Strict adherence to medical protocols and highest safety standards in every procedure"
    },
    {
      icon: Stethoscope,
      title: "Board Certified Experts",
      description: "All treatments performed by qualified, board-certified medical professionals"
    },
    {
      icon: Award,
      title: "Proven Results",
      description: "Thousands of successful treatments with consistent, natural-looking outcomes"
    },
    {
      icon: Clock,
      title: "Minimal Downtime",
      description: "Advanced techniques designed for quick recovery and immediate return to daily life"
    },
    {
      icon: Users,
      title: "Personalized Care",
      description: "Customized treatment plans tailored to your unique anatomy and aesthetic goals"
    },
    {
      icon: HeartHandshake,
      title: "Ongoing Support",
      description: "Comprehensive aftercare and follow-up to ensure optimal, lasting results"
    }
  ]

  return (
    <section className="py-24 lg:py-32 bg-white">
      <div className="container mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-sm font-medium tracking-widest uppercase text-primary-700">
            Why Choose Us
          </span>
          <h2 className="font-serif text-4xl lg:text-5xl font-medium text-neutral-900 mt-4 mb-6">
            The Luxe Aesthetics Difference
          </h2>
          <p className="text-lg text-neutral-600 leading-relaxed">
            We set ourselves apart through unwavering commitment to excellence, patient safety, and results that exceed expectations. Discover what makes our approach truly exceptional.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="group p-8 rounded-3xl bg-gradient-to-br from-neutral-50 to-white border border-neutral-100 hover:border-primary-200 hover:shadow-xl transition-all duration-500"
            >
              <div className="w-16 h-16 bg-primary-100 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary-700 transition-colors duration-300">
                <reason.icon className="w-8 h-8 text-primary-700 group-hover:text-white transition-colors duration-300" />
              </div>
              <h3 className="font-serif text-2xl font-semibold text-neutral-900 mb-4">
                {reason.title}
              </h3>
              <p className="text-neutral-600 leading-relaxed">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="mt-16 bg-gradient-to-r from-primary-700 to-primary-800 rounded-3xl p-8 lg:p-12 text-center text-white"
        >
          <h3 className="font-serif text-3xl lg:text-4xl font-medium mb-4">
            Ready to Transform Your Look?
          </h3>
          <p className="text-primary-100 text-lg mb-8 max-w-2xl mx-auto">
            Schedule a personalized consultation with our expert team and discover the possibilities for your aesthetic journey.
          </p>
          <a
            href="#consultation"
            className="inline-flex items-center justify-center px-8 py-4 bg-white text-primary-700 font-medium rounded-full hover:bg-neutral-100 transition-all duration-300 shadow-lg"
          >
            Book Your Consultation
          </a>
        </motion.div>
      </div>
    </section>
  )
}
