import { Mail, Phone, Facebook, MessageCircle, Music } from "lucide-react"
import { navLinks, socialLinks, companyInfo } from "../constants/index"
import { handleNavClick } from "../utils/scroll"

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-2 text-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-7xl">
        {/* === Main Footer Grid === */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mb-10">
          {/* Company Info */}
          <div>
            <div className="w-40 h-20 overflow-hidden flex items-center justify-center mb-4">
              <a
                href="#home"
                aria-label="Al-Jory Developments Home"
                className="block"
                onClick={(e) => handleNavClick(e, "#home")}
              >
                <img
                  src="/slide1.png"
                  alt="Al-Jory logo"
                  className="w-full h-full object-contain"
                />
              </a>
            </div>

            <p className="text-primary mb-4 leading-relaxed">
              {companyInfo.description}
            </p>

            <div className="space-y-3 text-primary">
              <div className="flex items-center space-x-2">
                <Mail size={18} className="text-accent" />
                <a
                  href={`mailto:${companyInfo.email}`}
                  className="hover:text-accent transition-colors no-underline"
                >
                  {companyInfo.email}
                </a>
              </div>
              <div className="flex items-center space-x-2">
                <Phone size={18} className="text-accent" />
                <a
                  href={`tel:${companyInfo.phone.replace(/\s/g, "")}`}
                  className="hover:text-accent transition-colors no-underline"
                >
                  {companyInfo.phone}
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold text-accent mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className="text-primary hover:text-accent transition-colors duration-200 no-underline"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-xl font-semibold text-3 mb-5">
              Follow Us
            </h3>
            <div className="flex space-x-4 mb-4">
              {socialLinks.map((social) => {
                const Icon =
                  social.icon === "facebook"
                    ? Facebook
                    : social.icon === "whatsapp"
                      ? MessageCircle
                      : social.icon === "tiktok"
                        ? Music
                        : null

                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-secondary/20 hover:bg-secondary/30 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-105"
                    aria-label={social.ariaLabel}
                  >
                    {Icon && <Icon className="text-1" size={30} />}
                  </a>
                )
              })}
            </div>
          </div>
        </div>

        {/* === Bottom Bar === */}
        <div className="border-t border-primary/50 pt-6 mt-6">
          <div className="flex flex-col md:flex-row justify-between items-center text-primary text-sm space-y-4 md:space-y-0">
            <p>
              © {currentYear} {companyInfo.name}. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <a
                href="#home"
                onClick={(e) => handleNavClick(e, "#home")}
                className="hover:text-accent transition-colors no-underline"
              >
                Privacy Policy
              </a>
              <a
                href="#home"
                onClick={(e) => handleNavClick(e, "#home")}
                className="hover:text-accent transition-colors no-underline"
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