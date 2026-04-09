"use client"

import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center bg-gradient-to-br from-neutral-50 via-white to-primary-50 overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 right-20 w-96 h-96 bg-primary-100 rounded-full blur-3xl opacity-40" />
      <div className="absolute bottom-20 left-20 w-72 h-72 bg-neutral-200 rounded-full blur-3xl opacity-40" />

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="space-y-8"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="inline-block"
            >
              <span className="text-sm font-medium tracking-widest uppercase text-primary-700">
                Premium Aesthetic Medicine
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="font-serif text-5xl lg:text-7xl font-medium leading-tight text-neutral-900"
            >
              Elevate Your
              <span className="block text-primary-700">Natural Beauty</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="text-lg lg:text-xl text-neutral-600 leading-relaxed max-w-xl"
            >
              Experience world-class aesthetic treatments in a sophisticated, patient-centered environment. Our expert team delivers natural, refined results tailored to your unique beauty goals.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.8 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <a
                href="#consultation"
                className="group inline-flex items-center justify-center px-8 py-4 bg-primary-700 text-white font-medium rounded-full hover:bg-primary-800 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Book a Consultation
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#treatments"
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-neutral-300 text-neutral-700 font-medium rounded-full hover:border-primary-700 hover:text-primary-700 transition-all duration-300"
              >
                View Treatments
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="flex items-center gap-8 pt-8 border-t border-neutral-200"
            >
              <div>
                <div className="text-3xl font-serif font-semibold text-neutral-900">15+</div>
                <div className="text-sm text-neutral-500">Years Experience</div>
              </div>
              <div>
                <div className="text-3xl font-serif font-semibold text-neutral-900">10K+</div>
                <div className="text-sm text-neutral-500">Happy Patients</div>
              </div>
              <div>
                <div className="text-3xl font-serif font-semibold text-neutral-900">98%</div>
                <div className="text-sm text-neutral-500">Satisfaction Rate</div>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 1, ease: "easeOut" }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&h=1000&fit=crop"
                alt="Premium aesthetic clinic interior"
                className="w-full h-[600px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            </div>
            
            {/* Floating card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.8 }}
              className="absolute -bottom-8 -left-8 bg-white p-6 rounded-2xl shadow-xl max-w-xs"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center">
                  <span className="text-2xl">✓</span>
                </div>
                <div>
                  <div className="font-semibold text-neutral-900">Board Certified</div>
                  <div className="text-sm text-neutral-500">Expert Medical Team</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
