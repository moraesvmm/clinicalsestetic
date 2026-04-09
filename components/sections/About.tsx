"use client"

import { motion } from "framer-motion"
import { Award, Users, Heart, Sparkles } from "lucide-react"

export default function About() {
  const values = [
    {
      icon: Award,
      title: "Excellence",
      description: "Committed to the highest standards of medical aesthetics and patient care"
    },
    {
      icon: Users,
      title: "Personalized",
      description: "Every treatment plan is tailored to your unique needs and goals"
    },
    {
      icon: Heart,
      title: "Compassion",
      description: "We believe in building lasting relationships based on trust and understanding"
    },
    {
      icon: Sparkles,
      title: "Innovation",
      description: "Utilizing cutting-edge technology and techniques for optimal results"
    }
  ]

  return (
    <section className="py-24 lg:py-32 bg-white">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.6 }}
                className="space-y-4"
              >
                <img
                  src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=400&h=500&fit=crop"
                  alt="Aesthetic treatment"
                  className="rounded-2xl shadow-lg w-full h-64 object-cover"
                />
                <img
                  src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=300&fit=crop"
                  alt="Professional consultation"
                  className="rounded-2xl shadow-lg w-full h-48 object-cover"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="space-y-4 pt-8"
              >
                <img
                  src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=400&h=300&fit=crop"
                  alt="Skincare treatment"
                  className="rounded-2xl shadow-lg w-full h-48 object-cover"
                />
                <img
                  src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=400&h=500&fit=crop"
                  alt="Modern clinic facility"
                  className="rounded-2xl shadow-lg w-full h-64 object-cover"
                />
              </motion.div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-sm font-medium tracking-widest uppercase text-primary-700"
            >
              About Our Clinic
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="font-serif text-4xl lg:text-5xl font-medium text-neutral-900 leading-tight"
            >
              Where Science Meets Artistry in Aesthetic Medicine
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="text-lg text-neutral-600 leading-relaxed"
            >
              Founded with a vision to redefine aesthetic medicine, our clinic combines advanced medical expertise with an artistic approach to beauty enhancement. We believe that true aesthetic success lies in subtle, natural transformations that enhance your inherent features.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="text-lg text-neutral-600 leading-relaxed"
            >
              Our team of board-certified physicians and licensed aestheticians brings together decades of combined experience in dermatology, plastic surgery, and non-invasive aesthetic treatments. We stay at the forefront of medical innovation, continuously updating our techniques and technologies to deliver exceptional results.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="grid grid-cols-2 gap-6 pt-4"
            >
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.7 + index * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center flex-shrink-0">
                    <value.icon className="w-5 h-5 text-primary-700" />
                  </div>
                  <div>
                    <div className="font-semibold text-neutral-900">{value.title}</div>
                    <div className="text-sm text-neutral-500">{value.description}</div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
