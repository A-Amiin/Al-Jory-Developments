import { navLinks, socialLinks, companyInfo } from '../constants'
import { handleNavClick } from '../utils/scroll'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-primary text-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold mb-4">Al-Jory Developments</h3>
            <p className="text-secondary mb-4 leading-relaxed">
              {companyInfo.description}
            </p>
            <div className="space-y-2 text-secondary">
              <p>
                <a
                  href={`mailto:${companyInfo.email}`}
                  className="hover:text-accent transition-colors no-underline"
                  aria-label={`Email ${companyInfo.email}`}
                >
                  {companyInfo.email}
                </a>
              </p>
              <p>
                <a
                  href={`tel:${companyInfo.phone.replace(/\s/g, '')}`}
                  className="hover:text-accent transition-colors no-underline"
                  aria-label={`Call ${companyInfo.phone}`}
                >
                  {companyInfo.phone}
                </a>
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="text-secondary hover:text-accent transition-colors no-underline"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-xl font-semibold mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-12 h-12 bg-secondary/20 hover:bg-secondary/30 rounded-full flex items-center justify-center transition-colors duration-200"
                  aria-label={social.ariaLabel}
                >
                  {/* Simple SVG icons - replace with actual icon components if needed */}
                  <span className="text-2xl" aria-hidden="true">
                    {social.icon === 'facebook' && '📘'}
                    {social.icon === 'whatsapp' && '💬'}
                    {social.icon === 'tiktok' && '🎵'}
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-secondary/20 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-secondary text-sm">
              © {currentYear} {companyInfo.name}. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <a
                href="#home"
                onClick={(e) => handleNavClick(e, '#home')}
                className="text-secondary hover:text-accent transition-colors no-underline"
              >
                Privacy Policy
              </a>
              <a
                href="#home"
                onClick={(e) => handleNavClick(e, '#home')}
                className="text-secondary hover:text-accent transition-colors no-underline"
              >
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

