'use client'

import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import { Target, Users, Zap, Award, TrendingUp, Heart } from 'lucide-react'
import { motion } from 'framer-motion'
import Link from 'next/link'

export default function About() {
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
                The <span className="gradient-text">Underdogs</span> Who Outwork Everyone
              </h1>
              <p className="text-xl text-gray-400">
                Born in April 2024. Based in Ahmedabad. Built on hunger, not hype.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Origin Story */}
        <section className="py-20 bg-dark">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-16"
            >
              <h2 className="text-4xl font-bold mb-6">Why We Started Adcraze</h2>
              <div className="space-y-4 text-gray-400 text-lg leading-relaxed">
                <p>
                  We worked at "reputable" agencies. You know the type—fancy offices, impressive client lists,
                  and campaigns that were more style than substance.
                </p>
                <p>
                  The problem? They got comfortable. Started treating client budgets like monopoly money.
                  Hired account managers who couldn't tell the difference between a click and a conversion.
                </p>
                <p>
                  So in April 2024, we said <span className="text-electric font-semibold">enough</span>.
                </p>
                <p className="text-white font-semibold text-xl">
                  We started Adcraze with one rule: Treat every rupee like it's our own.
                </p>
              </div>
            </motion.div>

            {/* Values */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold mb-8">What Makes Us Different</h2>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="p-6 bg-gradient-to-br from-electric/10 to-transparent border border-electric/20 rounded-xl">
                  <Target className="w-10 h-10 text-electric mb-4" />
                  <h3 className="text-xl font-bold mb-3">ROI Obsession</h3>
                  <p className="text-gray-400">
                    We don't care about vanity metrics. Every campaign is measured by one thing: Did it make you more money than you spent?
                  </p>
                </div>

                <div className="p-6 bg-gradient-to-br from-electric-purple/10 to-transparent border border-electric-purple/20 rounded-xl">
                  <Zap className="w-10 h-10 text-electric-purple mb-4" />
                  <h3 className="text-xl font-bold mb-3">Speed & Agility</h3>
                  <p className="text-gray-400">
                    No bureaucracy. No "let me check with my manager." We test, learn, and optimize faster than agencies 10x our size.
                  </p>
                </div>

                <div className="p-6 bg-gradient-to-br from-neon-green/10 to-transparent border border-neon-green/20 rounded-xl">
                  <Heart className="w-10 h-10 text-neon-green mb-4" />
                  <h3 className="text-xl font-bold mb-3">Skin in the Game</h3>
                  <p className="text-gray-400">
                    Your success builds our reputation. We're not some faceless corporation—your wins are literally our portfolio.
                  </p>
                </div>

                <div className="p-6 bg-gradient-to-br from-electric/10 to-transparent border border-electric/20 rounded-xl">
                  <Users className="w-10 h-10 text-electric mb-4" />
                  <h3 className="text-xl font-bold mb-3">No BS Transparency</h3>
                  <p className="text-gray-400">
                    You talk directly to the people running your campaigns. Weekly reports with actual insights, not corporate jargon.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Team Philosophy */}
        <section className="py-20 bg-gradient-to-b from-dark to-dark/80">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl font-bold mb-6">Small Team, Big Results</h2>
              <p className="text-xl text-gray-400">
                We're not trying to be the biggest agency. We're trying to be the best at what we do.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-electric to-electric-purple rounded-full flex items-center justify-center">
                  <Award className="w-10 h-10" />
                </div>
                <h3 className="text-xl font-bold mb-2">Certified Experts</h3>
                <p className="text-gray-400 text-sm">
                  Google Ads & Meta Blueprint certified. We know the platforms inside out.
                </p>
              </div>

              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-electric-purple to-neon-green rounded-full flex items-center justify-center">
                  <TrendingUp className="w-10 h-10" />
                </div>
                <h3 className="text-xl font-bold mb-2">Data-Driven</h3>
                <p className="text-gray-400 text-sm">
                  Every decision backed by data. No gut feelings, no guesswork.
                </p>
              </div>

              <div className="text-center">
                <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-neon-green to-electric rounded-full flex items-center justify-center">
                  <Zap className="w-10 h-10" />
                </div>
                <h3 className="text-xl font-bold mb-2">Always Learning</h3>
                <p className="text-gray-400 text-sm">
                  Digital marketing changes daily. We stay ahead so you don't fall behind.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Location */}
        <section className="py-20 bg-dark">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold mb-6">
                Proudly <span className="gradient-text">Ahmedabad</span>
              </h2>
              <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
                Based in Vastral, Ahmedabad. We understand the local market, but our strategies work nationwide.
                From Gujarat startups to pan-India brands, we've got you covered.
              </p>
              <div className="inline-block px-6 py-3 bg-electric/10 border border-electric/30 rounded-full text-electric font-semibold">
                📍 Vastral, Ahmedabad, Gujarat, India
              </div>
            </motion.div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-gradient-to-br from-electric/10 via-dark to-electric-purple/10">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Work With <span className="gradient-text">The Hungry Ones</span>
            </h2>
            <p className="text-xl text-gray-400 mb-8">
              We've got the skills, the tools, and most importantly—the hunger to prove ourselves.
            </p>
            <Link
              href="/contact"
              className="inline-block px-8 py-4 bg-gradient-to-r from-electric to-electric-purple rounded-lg font-semibold text-lg hover:shadow-2xl hover:shadow-electric/50 transition-all"
            >
              Let's Talk Strategy
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
