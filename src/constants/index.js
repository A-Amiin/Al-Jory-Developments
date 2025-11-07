// Navigation links
export const navLinks = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About Us', href: '#about' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'contact', label: 'Contact', href: '#contact' },
]

// Hero slider slides
export const heroSlides = [
  {
    id: 1,
    title: 'Building Dreams, Creating Communities',
    subtitle: 'Excellence in Real Estate Development',
    description: 'Transforming visions into reality with innovative design and quality construction.',
    image: "/slide1.png",
  },
  {
    id: 2,
    title: 'Sustainable Development',
    subtitle: 'Building for the Future',
    description: 'Creating environmentally responsible developments that stand the test of time.',
    image: "/slide2.jpg",
  },
  {
    id: 3,
    title: 'Prime Locations',
    subtitle: 'Strategic Property Investments',
    description: 'Handpicked locations that offer exceptional value and growth potential.',
    image: "/slide3.jpg",
  },
]

// Social media links
export const socialLinks = [
  {
    name: 'Facebook',
    url: 'https://facebook.com/aljorydevelopments',
    icon: 'facebook',
    ariaLabel: 'Visit our Facebook page',
  },
  {
    name: 'WhatsApp',
    url: 'https://wa.me/1234567890',
    icon: 'whatsapp',
    ariaLabel: 'Contact us on WhatsApp',
  },
  {
    name: 'TikTok',
    url: 'https://tiktok.com/@aljorydevelopments',
    icon: 'tiktok',
    ariaLabel: 'Follow us on TikTok',
  },
]

// Company information
export const companyInfo = {
  name: 'Al-Jory Developments',
  description: 'Leading real estate development company committed to excellence and innovation.',
  email: 'info@aljorydevelopments.com',
  phone: '+1 (234) 567-8900',
}

// Contact form API endpoint (can be overridden via env)
export const CONTACT_API_ENDPOINT =
  import.meta.env.VITE_CONTACT_API_ENDPOINT || '/api/contact'

