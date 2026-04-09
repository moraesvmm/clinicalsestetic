"use client"

import { motion } from "framer-motion"
import { ArrowRight, Droplets, Sparkles, Zap, Syringe, Scissors, Sun } from "lucide-react"

export default function Treatments() {
  const treatments = [
    {
      icon: Droplets,
      title: "Injectables & Fillers",
      description: "Strategic use of neuromodulators and dermal fillers to restore volume and smooth lines naturally",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&h=400&fit=crop"
    },
    {
      icon: Sparkles,
      title: "Skin Rejuvenation",
      description: "Advanced laser and light-based therapies to improve skin texture, tone, and overall radiance",
      image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&h=400&fit=crop"
    },
    {
      icon: Zap,
      title: "Body Contouring",
      description: "Non-surgical treatments to sculpt and define your body contours with minimal downtime",
      image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600&h=400&fit=crop"
    },
    {
      icon: Syringe,
      title: "PRP Therapy",
      description: "Platelet-rich plasma treatments to stimulate natural healing and collagen production",
      image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=600&h=400&fit=crop"
    },
    {
      icon: Scissors,
      title: "Facial Aesthetics",
      description: "Comprehensive facial treatments including chemical peels, microneedling, and more",
      image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=600&h=400&fit=crop"
    },
    {
      icon: Sun,
      title: "Wellness & Prevention",
      description: "Preventive skincare programs and wellness treatments to maintain long-term results",
      image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=600&h=400&fit=crop"
    }
  ]

  return (
    <section id="treatments" className="py-24 lg:py-32 bg-gradient-to-b from-white to-primary-50">
      <div className="container mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-sm font-medium tracking-widest uppercase text-primary-700">
            Our Expertise
          </span>
          <h2 className="font-serif text-4xl lg:text-5xl font-medium text-neutral-900 mt-4 mb-6">
            Premium Aesthetic Treatments
          </h2>
          <p className="text-lg text-neutral-600 leading-relaxed">
            Discover our comprehensive range of cutting-edge aesthetic procedures, each designed to deliver natural, refined results that enhance your unique beauty.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {treatments.map((treatment, index) => (
            <motion.div
              key={treatment.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500"
            >
              <div className="relative h-64 overflow-hidden">
                <img
                  src={treatment.image}
                  alt={treatment.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="w-12 h-12 bg-white/90 backdrop-blur-sm rounded-xl flex items-center justify-center mb-3">
                    <treatment.icon className="w-6 h-6 text-primary-700" />
                  </div>
                </div>
              </div>
              
              <div className="p-6 space-y-4">
                <h3 className="font-serif text-2xl font-semibold text-neutral-900 group-hover:text-primary-700 transition-colors">
                  {treatment.title}
                </h3>
                <p className="text-neutral-600 leading-relaxed">
                  {treatment.description}
                </p>
                <a
                  href="#consultation"
                  className="inline-flex items-center text-primary-700 font-medium group-hover:gap-2 gap-1 transition-all"
                >
                  Learn More
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="text-center mt-12"
        >
          <a
            href="#consultation"
            className="inline-flex items-center justify-center px-8 py-4 bg-primary-700 text-white font-medium rounded-full hover:bg-primary-800 transition-all duration-300 shadow-lg hover:shadow-xl"
          >
            Schedule Your Consultation
          </a>
        </motion.div>
      </div>
    </section>
  )
}
