'use client'

import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import { Mail, Phone, MapPin, Send, Calendar, MessageSquare } from 'lucide-react'
import { motion } from 'framer-motion'
import { useState } from 'react'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    budget: '',
    message: ''
  })

  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In production, this would send to your backend/CRM
    console.log('Form submitted:', formData)
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 5000)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <>
      <Navigation />

      <main className="pt-20">
        {/* Hero Section */}
        <section className="py-20 velocity-grid relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-dark/50 to-dark"></div>

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-5xl md:text-6xl font-bold mb-6">
                Let's <span className="gradient-text">Talk Strategy</span>
              </h1>
              <p className="text-xl text-gray-400">
                Free 30-minute consultation. No sales pitch, just honest feedback on your current marketing.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-20 bg-dark">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12">
              {/* Contact Form */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-3xl font-bold mb-6">Book Your Free Audit</h2>
                <p className="text-gray-400 mb-8">
                  Fill out the form below and we'll get back to you within 24 hours. Or call us directly for immediate assistance.
                </p>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-dark border border-electric/30 rounded-lg focus:outline-none focus:border-electric transition-colors"
                      placeholder="Rahul Sharma"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-dark border border-electric/30 rounded-lg focus:outline-none focus:border-electric transition-colors"
                      placeholder="rahul@company.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-dark border border-electric/30 rounded-lg focus:outline-none focus:border-electric transition-colors"
                      placeholder="+91 98765 43210"
                    />
                  </div>

                  <div>
                    <label htmlFor="company" className="block text-sm font-semibold mb-2">
                      Company Name
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-dark border border-electric/30 rounded-lg focus:outline-none focus:border-electric transition-colors"
                      placeholder="Your Company Pvt Ltd"
                    />
                  </div>

                  <div>
                    <label htmlFor="budget" className="block text-sm font-semibold mb-2">
                      Monthly Marketing Budget
                    </label>
                    <select
                      id="budget"
                      name="budget"
                      value={formData.budget}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-dark border border-electric/30 rounded-lg focus:outline-none focus:border-electric transition-colors"
                    >
                      <option value="">Select budget range</option>
                      <option value="under-50k">Under ₹50,000</option>
                      <option value="50k-1l">₹50,000 - ₹1,00,000</option>
                      <option value="1l-3l">₹1,00,000 - ₹3,00,000</option>
                      <option value="3l-5l">₹3,00,000 - ₹5,00,000</option>
                      <option value="5l+">₹5,00,000+</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold mb-2">
                      Tell Us About Your Goals
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-dark border border-electric/30 rounded-lg focus:outline-none focus:border-electric transition-colors resize-none"
                      placeholder="What are you trying to achieve? What challenges are you facing?"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full px-8 py-4 bg-gradient-to-r from-electric to-electric-purple rounded-lg font-semibold text-lg hover:shadow-2xl hover:shadow-electric/50 transition-all flex items-center justify-center gap-2"
                  >
                    {submitted ? (
                      <>
                        <span>✓ Sent! We'll be in touch soon</span>
                      </>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <Send size={20} />
                      </>
                    )}
                  </button>

                  <p className="text-sm text-gray-500 text-center">
                    By submitting this form, you agree to our privacy policy.
                  </p>
                </form>
              </motion.div>

              {/* Contact Info & Quick Links */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="space-y-8"
              >
                {/* Direct Contact */}
                <div className="p-8 bg-gradient-to-br from-electric/10 to-transparent border border-electric/20 rounded-xl">
                  <h3 className="text-2xl font-bold mb-6">Get In Touch</h3>

                  <div className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-electric/20 rounded-lg">
                        <Phone className="w-6 h-6 text-electric" />
                      </div>
                      <div>
                        <div className="font-semibold mb-1">Call Us</div>
                        <a href="tel:+919876543210" className="text-gray-400 hover:text-electric transition-colors">
                          +91 98765 43210
                        </a>
                        <div className="text-sm text-gray-500 mt-1">Mon-Sat, 10 AM - 7 PM IST</div>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-electric/20 rounded-lg">
                        <Mail className="w-6 h-6 text-electric" />
                      </div>
                      <div>
                        <div className="font-semibold mb-1">Email Us</div>
                        <a href="mailto:hello@adcraze.in" className="text-gray-400 hover:text-electric transition-colors">
                          hello@adcraze.in
                        </a>
                        <div className="text-sm text-gray-500 mt-1">24-hour response time</div>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="p-3 bg-electric/20 rounded-lg">
                        <MapPin className="w-6 h-6 text-electric" />
                      </div>
                      <div>
                        <div className="font-semibold mb-1">Visit Us</div>
                        <div className="text-gray-400">
                          Vastral, Ahmedabad<br />
                          Gujarat, India
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Quick Actions */}
                <div className="p-8 bg-gradient-to-br from-electric-purple/10 to-transparent border border-electric-purple/20 rounded-xl">
                  <h3 className="text-2xl font-bold mb-6">Prefer Other Channels?</h3>

                  <div className="space-y-4">
                    <a
                      href="https://wa.me/919876543210"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-4 bg-dark/50 rounded-lg hover:bg-dark/70 transition-all border border-electric-purple/20 hover:border-electric-purple"
                    >
                      <MessageSquare className="w-6 h-6 text-electric-purple" />
                      <div>
                        <div className="font-semibold">WhatsApp</div>
                        <div className="text-sm text-gray-400">Instant responses</div>
                      </div>
                    </a>

                    <a
                      href="https://calendly.com/adcraze"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 p-4 bg-dark/50 rounded-lg hover:bg-dark/70 transition-all border border-electric-purple/20 hover:border-electric-purple"
                    >
                      <Calendar className="w-6 h-6 text-electric-purple" />
                      <div>
                        <div className="font-semibold">Schedule a Call</div>
                        <div className="text-sm text-gray-400">Pick a time that works for you</div>
                      </div>
                    </a>
                  </div>
                </div>

                {/* What Happens Next */}
                <div className="p-8 bg-gradient-to-br from-neon-green/10 to-transparent border border-neon-green/20 rounded-xl">
                  <h3 className="text-2xl font-bold mb-6">What Happens Next?</h3>

                  <div className="space-y-4">
                    <div className="flex gap-4">
                      <div className="flex-shrink-0 w-8 h-8 bg-neon-green/20 rounded-full flex items-center justify-center text-neon-green font-bold">
                        1
                      </div>
                      <div>
                        <div className="font-semibold">We Review Your Info</div>
                        <div className="text-sm text-gray-400">Usually within 2 hours on business days</div>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <div className="flex-shrink-0 w-8 h-8 bg-neon-green/20 rounded-full flex items-center justify-center text-neon-green font-bold">
                        2
                      </div>
                      <div>
                        <div className="font-semibold">30-Min Strategy Call</div>
                        <div className="text-sm text-gray-400">No sales pitch, just honest advice</div>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <div className="flex-shrink-0 w-8 h-8 bg-neon-green/20 rounded-full flex items-center justify-center text-neon-green font-bold">
                        3
                      </div>
                      <div>
                        <div className="font-semibold">Custom Proposal</div>
                        <div className="text-sm text-gray-400">If we're a good fit, we'll send a detailed plan</div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="py-20 bg-gradient-to-b from-dark to-dark/80">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-4xl font-bold text-center mb-12">
              Frequently Asked <span className="gradient-text">Questions</span>
            </h2>

            <div className="space-y-6">
              <div className="p-6 bg-gradient-to-br from-electric/5 to-transparent border border-electric/20 rounded-xl">
                <h3 className="text-xl font-bold mb-2">What's your minimum budget requirement?</h3>
                <p className="text-gray-400">
                  We work with businesses spending at least ₹50,000/month on advertising. Below that, it's hard to generate
                  meaningful data and results.
                </p>
              </div>

              <div className="p-6 bg-gradient-to-br from-electric-purple/5 to-transparent border border-electric-purple/20 rounded-xl">
                <h3 className="text-xl font-bold mb-2">How long are your contracts?</h3>
                <p className="text-gray-400">
                  We recommend a 3-month minimum to properly test and optimize campaigns. But if we're not delivering
                  results, you can cancel anytime. No hard feelings.
                </p>
              </div>

              <div className="p-6 bg-gradient-to-br from-neon-green/5 to-transparent border border-neon-green/20 rounded-xl">
                <h3 className="text-xl font-bold mb-2">Do you work with businesses outside Ahmedabad?</h3>
                <p className="text-gray-400">
                  Absolutely! We're based in Ahmedabad but work with clients across India. Digital marketing has no borders.
                </p>
              </div>

              <div className="p-6 bg-gradient-to-br from-electric/5 to-transparent border border-electric/20 rounded-xl">
                <h3 className="text-xl font-bold mb-2">What results can I expect?</h3>
                <p className="text-gray-400">
                  We never promise specific numbers upfront—anyone who does is lying. But based on our track record, most
                  clients see 200-400% improvement in ROI within 3-6 months.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
