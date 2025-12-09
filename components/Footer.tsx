import Link from 'next/link'
import { Mail, Phone, MapPin, Linkedin, Instagram, Facebook } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-dark border-t border-electric/20 pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-bold gradient-text mb-4">ADCRAZE</h3>
            <p className="text-gray-400 text-sm">
              Performance marketing agency obsessed with ROI. We deliver results, not excuses.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-electric font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/#services" className="text-gray-400 hover:text-electric transition-colors">Services</Link></li>
              <li><Link href="/case-studies" className="text-gray-400 hover:text-electric transition-colors">Case Studies</Link></li>
              <li><Link href="/about" className="text-gray-400 hover:text-electric transition-colors">About Us</Link></li>
              <li><Link href="/contact" className="text-gray-400 hover:text-electric transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-electric font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-sm">
              <li className="text-gray-400">Google Ads Management</li>
              <li className="text-gray-400">Meta Ads (Facebook & Instagram)</li>
              <li className="text-gray-400">SEO Optimization</li>
              <li className="text-gray-400">Social Media Marketing</li>
              <li className="text-gray-400">Local Branding</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-electric font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2 text-gray-400">
                <MapPin size={16} className="mt-1 flex-shrink-0" />
                <span>Vastral, Ahmedabad, Gujarat, India</span>
              </li>
              <li className="flex items-center gap-2 text-gray-400">
                <Mail size={16} className="flex-shrink-0" />
                <a href="mailto:hello@adcraze.in" className="hover:text-electric transition-colors">
                  hello@adcraze.in
                </a>
              </li>
              <li className="flex items-center gap-2 text-gray-400">
                <Phone size={16} className="flex-shrink-0" />
                <a href="tel:+919876543210" className="hover:text-electric transition-colors">
                  +91 98765 43210
                </a>
              </li>
            </ul>

            {/* Social Links */}
            <div className="flex gap-4 mt-6">
              <a href="#" className="text-gray-400 hover:text-electric transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-electric transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-electric transition-colors">
                <Facebook size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-electric/20 text-center text-sm text-gray-400">
          <p>© {new Date().getFullYear()} Adcraze. All rights reserved. Est. April 2024</p>
        </div>
      </div>
    </footer>
  )
}
