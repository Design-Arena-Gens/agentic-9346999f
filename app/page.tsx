'use client'

import Link from 'next/link'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import { ArrowRight, Target, TrendingUp, Zap, Shield, BarChart3, Users, CheckCircle2 } from 'lucide-react'
import { motion } from 'framer-motion'

export default function Home() {
  return (
    <>
      <Navigation />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden velocity-grid">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-dark/50 to-dark"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-block mb-4 px-4 py-2 bg-electric/10 border border-electric/30 rounded-full text-electric text-sm font-semibold">
              Est. April 2024 • Ahmedabad, India
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              We're The <span className="gradient-text glow-electric">Hungry Ones</span>
              <br />
              <span className="text-3xl md:text-5xl text-gray-300">
                While Big Agencies Get Lazy, We Get Results
              </span>
            </h1>

            <p className="text-xl md:text-2xl text-gray-400 mb-8 max-w-3xl mx-auto">
              ROI-obsessed performance marketing agency that treats your budget like our own.
              No fluff. No excuses. Just measurable growth.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/contact"
                className="px-8 py-4 bg-gradient-to-r from-electric to-electric-purple rounded-lg font-semibold text-lg hover:shadow-2xl hover:shadow-electric/50 transition-all flex items-center gap-2"
              >
                Book Free Strategy Call
                <ArrowRight size={20} />
              </Link>
              <Link
                href="/#services"
                className="px-8 py-4 border-2 border-electric/50 rounded-lg font-semibold text-lg hover:bg-electric/10 transition-all"
              >
                See What We Do
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 mt-16 max-w-3xl mx-auto">
              <div>
                <div className="text-4xl font-bold gradient-text">300%</div>
                <div className="text-sm text-gray-400 mt-1">Avg. ROI Increase</div>
              </div>
              <div>
                <div className="text-4xl font-bold gradient-text">₹2.5Cr+</div>
                <div className="text-sm text-gray-400 mt-1">Ad Spend Managed</div>
              </div>
              <div>
                <div className="text-4xl font-bold gradient-text">50+</div>
                <div className="text-sm text-gray-400 mt-1">Brands Scaled</div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-1/4 left-10 w-20 h-20 bg-electric/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-1/4 right-10 w-32 h-32 bg-electric-purple/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-gradient-to-b from-dark to-dark/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Why <span className="gradient-text">Hungry</span> Beats Established
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              The big agencies got comfortable. We're still fighting for every rupee of ROI.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-8 bg-gradient-to-br from-electric/10 to-transparent border border-electric/20 rounded-xl hover:border-electric/50 transition-all"
            >
              <Target className="w-12 h-12 text-electric mb-4" />
              <h3 className="text-2xl font-bold mb-3">Your Success = Our Portfolio</h3>
              <p className="text-gray-400">
                We're new. We need your wins to build our reputation. That means we'll work 3x harder than any established agency.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="p-8 bg-gradient-to-br from-electric-purple/10 to-transparent border border-electric-purple/20 rounded-xl hover:border-electric-purple/50 transition-all"
            >
              <Zap className="w-12 h-12 text-electric-purple mb-4" />
              <h3 className="text-2xl font-bold mb-3">No Legacy BS</h3>
              <p className="text-gray-400">
                No outdated processes. No "this is how we've always done it." We use 2024's best tools and tactics, period.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="p-8 bg-gradient-to-br from-neon-green/10 to-transparent border border-neon-green/20 rounded-xl hover:border-neon-green/50 transition-all"
            >
              <Shield className="w-12 h-12 text-neon-green mb-4" />
              <h3 className="text-2xl font-bold mb-3">Direct Access</h3>
              <p className="text-gray-400">
                Talk to the people actually running your campaigns. No account managers who don't know a CPC from a CPA.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Our <span className="gradient-text">Arsenal</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Full-stack performance marketing. Every channel, every tactic, one goal: ROI.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Google Ads */}
            <div className="group p-8 bg-gradient-to-br from-electric/5 to-transparent border-2 border-electric/20 rounded-xl hover:border-electric transition-all">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-electric/20 rounded-lg">
                  <BarChart3 className="w-8 h-8 text-electric" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-3">Google Ads Management</h3>
                  <p className="text-gray-400 mb-4">
                    Search, Display, Shopping, Performance Max. We squeeze every click for maximum conversion value.
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2 text-sm">
                      <CheckCircle2 size={16} className="text-electric" />
                      <span>Keyword research & competitor analysis</span>
                    </li>
                    <li className="flex items-center gap-2 text-sm">
                      <CheckCircle2 size={16} className="text-electric" />
                      <span>Ad copy testing & optimization</span>
                    </li>
                    <li className="flex items-center gap-2 text-sm">
                      <CheckCircle2 size={16} className="text-electric" />
                      <span>Landing page conversion rate optimization</span>
                    </li>
                    <li className="flex items-center gap-2 text-sm">
                      <CheckCircle2 size={16} className="text-electric" />
                      <span>Weekly performance reports with actionable insights</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Meta Ads */}
            <div className="group p-8 bg-gradient-to-br from-electric-purple/5 to-transparent border-2 border-electric-purple/20 rounded-xl hover:border-electric-purple transition-all">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-electric-purple/20 rounded-lg">
                  <Users className="w-8 h-8 text-electric-purple" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-3">Meta Ads (Facebook & Instagram)</h3>
                  <p className="text-gray-400 mb-4">
                    Precision targeting meets creative that stops thumbs. Generate leads & sales while competitors waste budget.
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2 text-sm">
                      <CheckCircle2 size={16} className="text-electric-purple" />
                      <span>Custom & lookalike audience building</span>
                    </li>
                    <li className="flex items-center gap-2 text-sm">
                      <CheckCircle2 size={16} className="text-electric-purple" />
                      <span>Dynamic creative optimization</span>
                    </li>
                    <li className="flex items-center gap-2 text-sm">
                      <CheckCircle2 size={16} className="text-electric-purple" />
                      <span>Retargeting campaigns that convert</span>
                    </li>
                    <li className="flex items-center gap-2 text-sm">
                      <CheckCircle2 size={16} className="text-electric-purple" />
                      <span>A/B testing ad creative & messaging</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* SEO */}
            <div className="group p-8 bg-gradient-to-br from-neon-green/5 to-transparent border-2 border-neon-green/20 rounded-xl hover:border-neon-green transition-all">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-neon-green/20 rounded-lg">
                  <TrendingUp className="w-8 h-8 text-neon-green" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-3">SEO That Actually Ranks</h3>
                  <p className="text-gray-400 mb-4">
                    Technical SEO + content that answers buyer intent = organic traffic that converts.
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2 text-sm">
                      <CheckCircle2 size={16} className="text-neon-green" />
                      <span>Technical audit & site speed optimization</span>
                    </li>
                    <li className="flex items-center gap-2 text-sm">
                      <CheckCircle2 size={16} className="text-neon-green" />
                      <span>High-intent keyword targeting</span>
                    </li>
                    <li className="flex items-center gap-2 text-sm">
                      <CheckCircle2 size={16} className="text-neon-green" />
                      <span>Quality backlink acquisition</span>
                    </li>
                    <li className="flex items-center gap-2 text-sm">
                      <CheckCircle2 size={16} className="text-neon-green" />
                      <span>Local SEO for Ahmedabad businesses</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="group p-8 bg-gradient-to-br from-electric/5 to-transparent border-2 border-electric/20 rounded-xl hover:border-electric transition-all">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-electric/20 rounded-lg">
                  <Target className="w-8 h-8 text-electric" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-3">Social Media Marketing</h3>
                  <p className="text-gray-400 mb-4">
                    Content that builds community and drives commerce. Turn followers into customers.
                  </p>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2 text-sm">
                      <CheckCircle2 size={16} className="text-electric" />
                      <span>Content strategy & calendar</span>
                    </li>
                    <li className="flex items-center gap-2 text-sm">
                      <CheckCircle2 size={16} className="text-electric" />
                      <span>Graphic design & video production</span>
                    </li>
                    <li className="flex items-center gap-2 text-sm">
                      <CheckCircle2 size={16} className="text-electric" />
                      <span>Community management</span>
                    </li>
                    <li className="flex items-center gap-2 text-sm">
                      <CheckCircle2 size={16} className="text-electric" />
                      <span>Influencer partnerships</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-20 bg-gradient-to-b from-dark/80 to-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Real Results, <span className="gradient-text">Real Numbers</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="p-8 bg-gradient-to-br from-electric/10 to-transparent border border-electric/30 rounded-xl text-center"
            >
              <div className="text-5xl font-bold gradient-text mb-2">4.2x</div>
              <div className="text-sm text-gray-400 mb-4">ROAS in 90 days</div>
              <p className="text-sm text-gray-500">E-commerce brand, Fashion</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="p-8 bg-gradient-to-br from-electric-purple/10 to-transparent border border-electric-purple/30 rounded-xl text-center"
            >
              <div className="text-5xl font-bold gradient-text mb-2">₹18L</div>
              <div className="text-sm text-gray-400 mb-4">Revenue from ₹3L ad spend</div>
              <p className="text-sm text-gray-500">SaaS startup, B2B</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="p-8 bg-gradient-to-br from-neon-green/10 to-transparent border border-neon-green/30 rounded-xl text-center"
            >
              <div className="text-5xl font-bold gradient-text mb-2">67%</div>
              <div className="text-sm text-gray-400 mb-4">Reduction in cost-per-lead</div>
              <p className="text-sm text-gray-500">Real estate, Ahmedabad</p>
            </motion.div>
          </div>

          <div className="text-center mt-12">
            <Link
              href="/case-studies"
              className="inline-flex items-center gap-2 text-electric hover:text-electric-purple transition-colors font-semibold"
            >
              View All Case Studies
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-electric/10 via-dark to-electric-purple/10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to <span className="gradient-text">Stop Wasting</span> Ad Spend?
          </h2>
          <p className="text-xl text-gray-400 mb-8">
            Free 30-minute strategy call. We'll audit your current campaigns and show you exactly where you're leaving money on the table.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-electric to-electric-purple rounded-lg font-semibold text-lg hover:shadow-2xl hover:shadow-electric/50 transition-all"
          >
            Book Your Free Audit
            <ArrowRight size={20} />
          </Link>
          <p className="text-sm text-gray-500 mt-4">No obligation. No sales pitch. Just honest feedback.</p>
        </div>
      </section>

      <Footer />
    </>
  )
}
