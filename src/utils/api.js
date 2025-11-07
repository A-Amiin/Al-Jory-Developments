/**
 * Submit contact form data to API
 * @param {Object} formData - Form data object
 * @returns {Promise<Object>} Response from API
 */
export const submitContactForm = async (formData) => {
  const endpoint = import.meta.env.VITE_CONTACT_API_ENDPOINT || '/api/contact'

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    })

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }

    const data = await response.json()
    return { success: true, data }
  } catch (error) {
    console.error('Error submitting form:', error)
    throw error
  }
}

