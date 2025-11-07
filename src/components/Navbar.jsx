import { useState, useEffect } from 'react'
import { navLinks } from '../constants'
import useStore from '../store/useStore'
import { handleNavClick } from '../utils/scroll'

const Navbar = () => {
  const { isMenuOpen, toggleMenu, closeMenu } = useStore()
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close menu when clicking outside
  useEffect(() => {
    if (isMenuOpen) {
      const handleClickOutside = () => closeMenu()
      document.addEventListener('click', handleClickOutside)
      return () => document.removeEventListener('click', handleClickOutside)
    }
  }, [isMenuOpen, closeMenu])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
        ? 'bg-white shadow-md py-4'
        : 'bg-transparent py-4'
        }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="w-36 h-16 overflow-hidden flex items-center justify-center">
            <a
              href="#home"
              onClick={(e) => handleNavClick(e, '#home')}
              aria-label="Al-Jory Developments Home"
              className="block"
            >
              <img
                src="/slide1.png"
                alt="Al-Jory logo"
                className="w-full h-full object-contain"
              />
            </a>
          </div>


          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => {
                  handleNavClick(e, link.href)
                  closeMenu()
                }}
                className="text-primary hover:text-accent transition-colors duration-200 font-medium no-underline"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => {
                handleNavClick(e, '#contact')
                closeMenu()
              }}
              className="bg-accent hover:bg-accent-light text-white px-6 py-2 rounded-lg transition-colors duration-200 font-medium no-underline"
            >
              Contact Us
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              toggleMenu()
            }}
            className="md:hidden flex flex-col justify-center items-center w-10 h-10 space-y-1.5 focus:outline-none focus:ring-2 focus:ring-accent rounded"
            aria-label="Toggle menu"
            aria-expanded={isMenuOpen}
          >
            <span
              className={`block w-6 h-0.5 bg-primary transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-2' : ''
                }`}
            />
            <span
              className={`block w-6 h-0.5 bg-primary transition-all duration-300 ${isMenuOpen ? 'opacity-0' : 'opacity-100'
                }`}
            />
            <span
              className={`block w-6 h-0.5 bg-primary transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''
                }`}
            />
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden mt-4 overflow-hidden transition-all duration-300 ${isMenuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
            }`}
        >
          <div className="flex flex-col space-y-4 bg-white rounded-lg p-4 shadow-lg">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => {
                  handleNavClick(e, link.href)
                  closeMenu()
                }}
                className="text-primary hover:text-accent transition-colors duration-200 font-medium py-2 no-underline"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={(e) => {
                handleNavClick(e, '#contact')
                closeMenu()
              }}
              className="bg-accent hover:bg-accent-light text-white px-6 py-2 rounded-lg transition-colors duration-200 font-medium text-center no-underline"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar

