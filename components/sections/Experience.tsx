"use client"

import { motion } from "framer-motion"
import { Star, Quote } from "lucide-react"

export default function Experience() {
  const testimonials = [
    {
      name: "Sarah Mitchell",
      treatment: "Facial Rejuvenation",
      content: "The attention to detail and personalized approach exceeded my expectations. The results are incredibly natural, and I feel more confident than ever.",
      rating: 5
    },
    {
      name: "Jennifer Adams",
      treatment: "Injectables & Fillers",
      content: "From consultation to aftercare, every step was handled with professionalism and care. The team truly understands how to enhance beauty without overdoing it.",
      rating: 5
    },
    {
      name: "Michelle Rodriguez",
      treatment: "Body Contouring",
      content: "I've visited several clinics before, but Luxe Aesthetics is in a league of its own. The results speak for themselves, and the experience was seamless.",
      rating: 5
    }
  ]

  return (
    <section className="py-24 lg:py-32 bg-gradient-to-b from-primary-50 to-white">
      <div className="container mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-sm font-medium tracking-widest uppercase text-primary-700">
            Patient Experience
          </span>
          <h2 className="font-serif text-4xl lg:text-5xl font-medium text-neutral-900 mt-4 mb-6">
            Real Stories, Real Results
          </h2>
          <p className="text-lg text-neutral-600 leading-relaxed">
            Our patients' satisfaction is our greatest achievement. Read about their experiences and the transformations they've achieved with our expert care.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="bg-white p-8 rounded-3xl shadow-lg hover:shadow-xl transition-all duration-500 relative"
            >
              <Quote className="w-12 h-12 text-primary-200 absolute top-6 right-6" />
              
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-primary-500 text-primary-500" />
                ))}
              </div>
              
              <p className="text-neutral-700 leading-relaxed mb-6 italic">
                "{testimonial.content}"
              </p>
              
              <div className="border-t border-neutral-200 pt-6">
                <div className="font-semibold text-neutral-900">{testimonial.name}</div>
                <div className="text-sm text-primary-700">{testimonial.treatment}</div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-3xl p-8 lg:p-12 shadow-xl"
        >
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="font-serif text-3xl lg:text-4xl font-medium text-neutral-900 mb-6">
                Your Transformation Journey
              </h3>
              <p className="text-neutral-600 leading-relaxed mb-8">
                Every patient's journey is unique. We begin with a comprehensive consultation to understand your goals, assess your needs, and create a personalized treatment plan. Our team guides you through every step, ensuring comfort, clarity, and confidence throughout the process.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="font-semibold text-primary-700">1</span>
                  </div>
                  <div className="font-medium text-neutral-900">Initial Consultation & Assessment</div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="font-semibold text-primary-700">2</span>
                  </div>
                  <div className="font-medium text-neutral-900">Personalized Treatment Plan</div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="font-semibold text-primary-700">3</span>
                  </div>
                  <div className="font-medium text-neutral-900">Expert Treatment & Care</div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-primary-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="font-semibold text-primary-700">4</span>
                  </div>
                  <div className="font-medium text-neutral-900">Follow-up & Ongoing Support</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1559757175-5700dde675bc?w=600&h=700&fit=crop"
                alt="Patient consultation"
                className="rounded-3xl shadow-2xl w-full"
              />
              <div className="absolute -bottom-6 -right-6 bg-primary-700 text-white p-6 rounded-2xl shadow-xl">
                <div className="text-4xl font-serif font-semibold">98%</div>
                <div className="text-sm text-primary-200">Patient Satisfaction</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
