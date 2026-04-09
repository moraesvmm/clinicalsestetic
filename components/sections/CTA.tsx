"use client"

import { motion } from "framer-motion"
import { ArrowRight, Phone, Mail, MapPin } from "lucide-react"

export default function CTA() {
  return (
    <section id="consultation" className="py-24 lg:py-32 bg-neutral-900 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_30%_50%,rgba(196,138,106,0.3),transparent_50%)]" />
        <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_70%_50%,rgba(196,138,106,0.3),transparent_50%)]" />
      </div>

      <div className="container mx-auto px-6 lg:px-12 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <span className="text-sm font-medium tracking-widest uppercase text-primary-400">
              Start Your Journey
            </span>
            
            <h2 className="font-serif text-4xl lg:text-6xl font-medium text-white leading-tight">
              Ready to Elevate Your
              <span className="block text-primary-400">Natural Beauty?</span>
            </h2>
            
            <p className="text-xl text-neutral-300 leading-relaxed max-w-2xl mx-auto">
              Take the first step towards your aesthetic transformation. Schedule a personalized consultation with our expert team and discover the possibilities tailored just for you.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
              <a
                href="mailto:contact@luxe-aesthetics.com"
                className="group inline-flex items-center justify-center px-8 py-4 bg-primary-700 text-white font-medium rounded-full hover:bg-primary-600 transition-all duration-300 shadow-lg hover:shadow-xl"
              >
                Book Your Consultation
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="tel:+1234567890"
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-neutral-600 text-white font-medium rounded-full hover:border-primary-700 hover:text-primary-400 transition-all duration-300"
              >
                Call Us Now
              </a>
            </div>

            <div className="grid md:grid-cols-3 gap-8 pt-12 border-t border-neutral-800">
              <div className="flex flex-col items-center gap-3">
                <div className="w-12 h-12 bg-primary-900 rounded-full flex items-center justify-center">
                  <Phone className="w-6 h-6 text-primary-400" />
                </div>
                <div className="text-neutral-400 text-sm">Call Us</div>
                <div className="text-white font-medium">+1 (234) 567-890</div>
              </div>
              <div className="flex flex-col items-center gap-3">
                <div className="w-12 h-12 bg-primary-900 rounded-full flex items-center justify-center">
                  <Mail className="w-6 h-6 text-primary-400" />
                </div>
                <div className="text-neutral-400 text-sm">Email Us</div>
                <div className="text-white font-medium">contact@luxe-aesthetics.com</div>
              </div>
              <div className="flex flex-col items-center gap-3">
                <div className="w-12 h-12 bg-primary-900 rounded-full flex items-center justify-center">
                  <MapPin className="w-6 h-6 text-primary-400" />
                </div>
                <div className="text-neutral-400 text-sm">Visit Us</div>
                <div className="text-white font-medium">123 Luxury Lane, Beverly Hills</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
