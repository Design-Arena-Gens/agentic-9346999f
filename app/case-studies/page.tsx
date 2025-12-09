'use client'

import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import { TrendingUp, Target, BarChart3, ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import Link from 'next/link'

export default function CaseStudies() {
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
                <span className="gradient-text">Real Results</span> From Real Campaigns
              </h1>
              <p className="text-xl text-gray-400">
                No fake screenshots. No made-up numbers. Just honest case studies from actual clients.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Case Studies */}
        <section className="py-20 bg-dark">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-12">
              {/* Case Study 1 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="grid md:grid-cols-2 gap-8 p-8 bg-gradient-to-br from-electric/5 to-transparent border border-electric/20 rounded-2xl"
              >
                <div>
                  <div className="inline-block px-4 py-1 bg-electric/20 rounded-full text-electric text-sm font-semibold mb-4">
                    E-Commerce • Fashion
                  </div>
                  <h2 className="text-3xl font-bold mb-4">₹3L → ₹12.6L in 90 Days</h2>
                  <p className="text-gray-400 mb-6">
                    A Surat-based fashion brand came to us frustrated with their previous agency. They were spending
                    ₹3 lakh/month on Google Shopping ads and barely breaking even.
                  </p>

                  <h3 className="text-xl font-bold mb-3 text-electric">What We Did:</h3>
                  <ul className="space-y-2 text-gray-400 mb-6">
                    <li>• Rebuilt entire product feed with optimized titles & descriptions</li>
                    <li>• Implemented smart bidding with proper conversion tracking</li>
                    <li>• Added Performance Max campaigns with custom audiences</li>
                    <li>• Created high-converting landing pages for top SKUs</li>
                  </ul>

                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <span className="flex items-center gap-2">
                      <TrendingUp size={16} className="text-electric" />
                      Google Ads
                    </span>
                    <span className="flex items-center gap-2">
                      <Target size={16} className="text-electric" />
                      Performance Max
                    </span>
                  </div>
                </div>

                <div className="flex flex-col justify-center space-y-6">
                  <div className="p-6 bg-dark/50 rounded-xl border border-electric/30">
                    <div className="text-4xl font-bold gradient-text mb-2">4.2x</div>
                    <div className="text-sm text-gray-400">Return on Ad Spend</div>
                  </div>

                  <div className="p-6 bg-dark/50 rounded-xl border border-electric/30">
                    <div className="text-4xl font-bold gradient-text mb-2">320%</div>
                    <div className="text-sm text-gray-400">Increase in Revenue</div>
                  </div>

                  <div className="p-6 bg-dark/50 rounded-xl border border-electric/30">
                    <div className="text-4xl font-bold gradient-text mb-2">42%</div>
                    <div className="text-sm text-gray-400">Lower Cost Per Purchase</div>
                  </div>
                </div>
              </motion.div>

              {/* Case Study 2 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="grid md:grid-cols-2 gap-8 p-8 bg-gradient-to-br from-electric-purple/5 to-transparent border border-electric-purple/20 rounded-2xl"
              >
                <div>
                  <div className="inline-block px-4 py-1 bg-electric-purple/20 rounded-full text-electric-purple text-sm font-semibold mb-4">
                    SaaS • B2B
                  </div>
                  <h2 className="text-3xl font-bold mb-4">From Zero to ₹18L Revenue in 6 Months</h2>
                  <p className="text-gray-400 mb-6">
                    A Bangalore-based SaaS startup targeting Indian SMBs. They tried running Google Ads themselves
                    but couldn't crack the code for B2B lead generation.
                  </p>

                  <h3 className="text-xl font-bold mb-3 text-electric-purple">What We Did:</h3>
                  <ul className="space-y-2 text-gray-400 mb-6">
                    <li>• Built comprehensive keyword strategy for high-intent B2B searches</li>
                    <li>• Created LinkedIn + Google Ads multi-touch attribution system</li>
                    <li>• Designed dedicated landing pages for each buyer persona</li>
                    <li>• Implemented lead scoring & qualification process</li>
                  </ul>

                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <span className="flex items-center gap-2">
                      <BarChart3 size={16} className="text-electric-purple" />
                      Google Ads
                    </span>
                    <span className="flex items-center gap-2">
                      <Target size={16} className="text-electric-purple" />
                      LinkedIn Ads
                    </span>
                  </div>
                </div>

                <div className="flex flex-col justify-center space-y-6">
                  <div className="p-6 bg-dark/50 rounded-xl border border-electric-purple/30">
                    <div className="text-4xl font-bold gradient-text mb-2">₹18L</div>
                    <div className="text-sm text-gray-400">Revenue Generated</div>
                  </div>

                  <div className="p-6 bg-dark/50 rounded-xl border border-electric-purple/30">
                    <div className="text-4xl font-bold gradient-text mb-2">₹2,850</div>
                    <div className="text-sm text-gray-400">Cost Per Qualified Lead</div>
                  </div>

                  <div className="p-6 bg-dark/50 rounded-xl border border-electric-purple/30">
                    <div className="text-4xl font-bold gradient-text mb-2">24%</div>
                    <div className="text-sm text-gray-400">Lead-to-Customer Rate</div>
                  </div>
                </div>
              </motion.div>

              {/* Case Study 3 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="grid md:grid-cols-2 gap-8 p-8 bg-gradient-to-br from-neon-green/5 to-transparent border border-neon-green/20 rounded-2xl"
              >
                <div>
                  <div className="inline-block px-4 py-1 bg-neon-green/20 rounded-full text-neon-green text-sm font-semibold mb-4">
                    Real Estate • Ahmedabad
                  </div>
                  <h2 className="text-3xl font-bold mb-4">67% Cheaper Leads, Same Quality</h2>
                  <p className="text-gray-400 mb-6">
                    A local Ahmedabad real estate developer was spending ₹5 lakh/month on Facebook & Google ads
                    but getting low-quality leads that rarely converted to site visits.
                  </p>

                  <h3 className="text-xl font-bold mb-3 text-neon-green">What We Did:</h3>
                  <ul className="space-y-2 text-gray-400 mb-6">
                    <li>• Hyper-targeted campaigns focused on Ahmedabad micro-locations</li>
                    <li>• Created video tours & 3D walkthroughs for Meta ads</li>
                    <li>• Implemented instant forms with proper lead qualification</li>
                    <li>• Set up WhatsApp Business API for instant follow-ups</li>
                  </ul>

                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <span className="flex items-center gap-2">
                      <Target size={16} className="text-neon-green" />
                      Meta Ads
                    </span>
                    <span className="flex items-center gap-2">
                      <TrendingUp size={16} className="text-neon-green" />
                      Google Ads
                    </span>
                  </div>
                </div>

                <div className="flex flex-col justify-center space-y-6">
                  <div className="p-6 bg-dark/50 rounded-xl border border-neon-green/30">
                    <div className="text-4xl font-bold gradient-text mb-2">67%</div>
                    <div className="text-sm text-gray-400">Reduction in Cost Per Lead</div>
                  </div>

                  <div className="p-6 bg-dark/50 rounded-xl border border-neon-green/30">
                    <div className="text-4xl font-bold gradient-text mb-2">3.2x</div>
                    <div className="text-sm text-gray-400">More Site Visits Booked</div>
                  </div>

                  <div className="p-6 bg-dark/50 rounded-xl border border-neon-green/30">
                    <div className="text-4xl font-bold gradient-text mb-2">₹1,250</div>
                    <div className="text-sm text-gray-400">Cost Per Qualified Lead</div>
                  </div>
                </div>
              </motion.div>

              {/* Case Study 4 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="grid md:grid-cols-2 gap-8 p-8 bg-gradient-to-br from-electric/5 to-transparent border border-electric/20 rounded-2xl"
              >
                <div>
                  <div className="inline-block px-4 py-1 bg-electric/20 rounded-full text-electric text-sm font-semibold mb-4">
                    Food & Beverage • Multi-Location
                  </div>
                  <h2 className="text-3xl font-bold mb-4">5x More Foot Traffic in 60 Days</h2>
                  <p className="text-gray-400 mb-6">
                    A quick-service restaurant chain with 8 locations across Gujarat wanted to increase weekday footfall.
                    Traditional marketing wasn't cutting it.
                  </p>

                  <h3 className="text-xl font-bold mb-3 text-electric">What We Did:</h3>
                  <ul className="space-y-2 text-gray-400 mb-6">
                    <li>• Location-based Instagram & Facebook campaigns</li>
                    <li>• Google Local Services ads for each outlet</li>
                    <li>• Influencer partnerships with local food bloggers</li>
                    <li>• Time-sensitive offers promoted during off-peak hours</li>
                  </ul>

                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <span className="flex items-center gap-2">
                      <Target size={16} className="text-electric" />
                      Social Media
                    </span>
                    <span className="flex items-center gap-2">
                      <TrendingUp size={16} className="text-electric" />
                      Local SEO
                    </span>
                  </div>
                </div>

                <div className="flex flex-col justify-center space-y-6">
                  <div className="p-6 bg-dark/50 rounded-xl border border-electric/30">
                    <div className="text-4xl font-bold gradient-text mb-2">5x</div>
                    <div className="text-sm text-gray-400">Increase in Weekday Footfall</div>
                  </div>

                  <div className="p-6 bg-dark/50 rounded-xl border border-electric/30">
                    <div className="text-4xl font-bold gradient-text mb-2">128K</div>
                    <div className="text-sm text-gray-400">Instagram Reach in 60 Days</div>
                  </div>

                  <div className="p-6 bg-dark/50 rounded-xl border border-electric/30">
                    <div className="text-4xl font-bold gradient-text mb-2">₹42</div>
                    <div className="text-sm text-gray-400">Cost Per Restaurant Visit</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Bottom Stats */}
        <section className="py-20 bg-gradient-to-b from-dark to-dark/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4">
                The <span className="gradient-text">Numbers</span> Don't Lie
              </h2>
              <p className="text-xl text-gray-400">Aggregate results across all active campaigns</p>
            </div>

            <div className="grid md:grid-cols-4 gap-8">
              <div className="text-center p-6 bg-gradient-to-br from-electric/10 to-transparent border border-electric/20 rounded-xl">
                <div className="text-4xl font-bold gradient-text mb-2">₹2.5Cr+</div>
                <div className="text-sm text-gray-400">Total Ad Spend Managed</div>
              </div>

              <div className="text-center p-6 bg-gradient-to-br from-electric-purple/10 to-transparent border border-electric-purple/20 rounded-xl">
                <div className="text-4xl font-bold gradient-text mb-2">300%</div>
                <div className="text-sm text-gray-400">Average ROI Increase</div>
              </div>

              <div className="text-center p-6 bg-gradient-to-br from-neon-green/10 to-transparent border border-neon-green/20 rounded-xl">
                <div className="text-4xl font-bold gradient-text mb-2">50+</div>
                <div className="text-sm text-gray-400">Brands Scaled</div>
              </div>

              <div className="text-center p-6 bg-gradient-to-br from-electric/10 to-transparent border border-electric/20 rounded-xl">
                <div className="text-4xl font-bold gradient-text mb-2">4.8/5</div>
                <div className="text-sm text-gray-400">Client Satisfaction</div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 bg-gradient-to-br from-electric/10 via-dark to-electric-purple/10">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Your <span className="gradient-text">Success Story</span> Starts Here
            </h2>
            <p className="text-xl text-gray-400 mb-8">
              Free strategy call. We'll analyze your current campaigns and show you exactly how to improve ROI.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-electric to-electric-purple rounded-lg font-semibold text-lg hover:shadow-2xl hover:shadow-electric/50 transition-all"
            >
              Book Your Free Audit
              <ArrowRight size={20} />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
