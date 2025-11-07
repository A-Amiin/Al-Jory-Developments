/**
 * Smooth scroll to an element by ID
 * @param {string} elementId - The ID of the element to scroll to
 * @param {number} offset - Optional offset from the top (default: 80)
 */
export const scrollToElement = (elementId, offset = 80) => {
  const element = document.getElementById(elementId)
  if (element) {
    const elementPosition = element.getBoundingClientRect().top
    const offsetPosition = elementPosition + window.pageYOffset - offset

    window.scrollTo({
      top: offsetPosition,
      behavior: 'smooth',
    })
  }
}

/**
 * Handle navigation click with smooth scroll
 * @param {Event} e - Click event
 * @param {string} href - Hash href (e.g., '#about')
 */
export const handleNavClick = (e, href) => {
  e.preventDefault()
  const elementId = href.replace('#', '')
  scrollToElement(elementId)
}

