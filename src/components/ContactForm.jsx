import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useState } from 'react'
import useStore from '../store/useStore'
import { submitContactForm } from '../utils/api'
import { useIntersectionObserver } from '../hooks/useIntersectionObserver'

// Zod schema for form validation
const contactSchema = z.object({
  firstName: z
    .string()
    .min(2, 'First name must be at least 2 characters')
    .max(50, 'First name must be less than 50 characters'),
  lastName: z
    .string()
    .min(2, 'Last name must be at least 2 characters')
    .max(50, 'Last name must be less than 50 characters'),
  email: z.string().email('Please enter a valid email address'),
  message: z
    .string()
    .min(10, 'Message must be at least 10 characters')
    .max(1000, 'Message must be less than 1000 characters'),
  // Honeypot field for spam protection
  website: z.string().max(0, 'Spam detected'),
})

const ContactForm = () => {
  const { formStatus, formMessage, setFormStatus } = useStore()
  const [sectionRef, isSectionVisible] = useIntersectionObserver({
    threshold: 0.1,
    rootMargin: '-50px',
  })

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      message: '',
      website: '', // Honeypot
    },
  })

  const onSubmit = async (data) => {
    // Check honeypot field
    if (data.website) {
      setFormStatus('error', 'Spam detected')
      return
    }

    setFormStatus('loading', '')

    try {
      // Remove honeypot field before submission
      const { website, ...formData } = data
      await submitContactForm(formData)
      setFormStatus('success', 'Thank you! Your message has been sent successfully.')
      reset()
    } catch (error) {
      setFormStatus(
        'error',
        'Sorry, there was an error sending your message. Please try again later.'
      )
    }
  }

  const [messageLength, setMessageLength] = useState(0)

  return (
    <section
      id="contact"
      ref={sectionRef}
      className={`py-20 px-4 sm:px-6 lg:px-8 bg-white transition-all duration-1000 ${
        isSectionVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      <div className="container mx-auto max-w-2xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary mb-4">
            Contact Us
          </h2>
          <div className="w-24 h-1 bg-accent mx-auto mb-4"></div>
          <p className="text-lg text-gray-700">
            Have a question or want to discuss your project? We'd love to hear
            from you.
          </p>
        </div>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-6"
          noValidate
        >
          {/* Honeypot field - hidden from users */}
          <input
            type="text"
            {...register('website')}
            tabIndex="-1"
            autoComplete="off"
            aria-hidden="true"
            className="sr-only"
          />

          {/* Success Message */}
          {formStatus === 'success' && (
            <div
              className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg animate-fade-in flex items-center gap-2"
              role="alert"
            >
              <svg
                className="w-5 h-5 flex-shrink-0"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                  clipRule="evenodd"
                />
              </svg>
              <p className="font-medium">{formMessage}</p>
            </div>
          )}

          {/* Error Message */}
          {formStatus === 'error' && formMessage && (
            <div
              className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg animate-shake flex items-center gap-2"
              role="alert"
            >
              <svg
                className="w-5 h-5 flex-shrink-0"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                  clipRule="evenodd"
                />
              </svg>
              <p className="font-medium">{formMessage}</p>
            </div>
          )}

          {/* Form Fields */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* First Name */}
            <div>
              <label
                htmlFor="firstName"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                First Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="firstName"
                {...register('firstName')}
                aria-invalid={errors.firstName ? 'true' : 'false'}
                aria-describedby={errors.firstName ? 'firstName-error' : undefined}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-colors ${
                  errors.firstName
                    ? 'border-red-500 bg-red-50'
                    : 'border-gray-300 bg-white'
                }`}
                disabled={isSubmitting}
              />
              {errors.firstName && (
                <p
                  id="firstName-error"
                  className="mt-1 text-sm text-red-600"
                  role="alert"
                >
                  {errors.firstName.message}
                </p>
              )}
            </div>

            {/* Last Name */}
            <div>
              <label
                htmlFor="lastName"
                className="block text-sm font-medium text-gray-700 mb-2"
              >
                Last Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="lastName"
                {...register('lastName')}
                aria-invalid={errors.lastName ? 'true' : 'false'}
                aria-describedby={errors.lastName ? 'lastName-error' : undefined}
                className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-colors ${
                  errors.lastName
                    ? 'border-red-500 bg-red-50'
                    : 'border-gray-300 bg-white'
                }`}
                disabled={isSubmitting}
              />
              {errors.lastName && (
                <p
                  id="lastName-error"
                  className="mt-1 text-sm text-red-600"
                  role="alert"
                >
                  {errors.lastName.message}
                </p>
              )}
            </div>
          </div>

          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Email <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              id="email"
              {...register('email')}
              aria-invalid={errors.email ? 'true' : 'false'}
              aria-describedby={errors.email ? 'email-error' : undefined}
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-colors ${
                errors.email
                  ? 'border-red-500 bg-red-50'
                  : 'border-gray-300 bg-white'
              }`}
              disabled={isSubmitting}
            />
            {errors.email && (
              <p
                id="email-error"
                className="mt-1 text-sm text-red-600"
                role="alert"
              >
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Message */}
          <div>
            <label
              htmlFor="message"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Message <span className="text-red-500">*</span>
            </label>
            <textarea
              id="message"
              {...register('message', {
                onChange: (e) => setMessageLength(e.target.value.length),
              })}
              rows={6}
              aria-invalid={errors.message ? 'true' : 'false'}
              aria-describedby={
                errors.message
                  ? 'message-error'
                  : 'message-counter'
              }
              className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-colors resize-vertical ${
                errors.message
                  ? 'border-red-500 bg-red-50'
                  : 'border-gray-300 bg-white'
              }`}
              disabled={isSubmitting}
              maxLength={1000}
            />
            <div className="flex justify-between items-center mt-1">
              {errors.message && (
                <p
                  id="message-error"
                  className="text-sm text-red-600"
                  role="alert"
                >
                  {errors.message.message}
                </p>
              )}
              <p
                id="message-counter"
                className={`text-sm ml-auto ${
                  messageLength > 900 ? 'text-orange-500' : 'text-gray-500'
                }`}
              >
                {messageLength} / 1000
              </p>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className={`w-full bg-accent hover:bg-accent-light text-white px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none relative overflow-hidden ${
              isSubmitting ? 'cursor-wait' : ''
            }`}
          >
            {isSubmitting && (
              <span className="absolute inset-0 flex items-center justify-center">
                <svg
                  className="animate-spin h-5 w-5 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
              </span>
            )}
            <span className={isSubmitting ? 'invisible' : ''}>
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </span>
          </button>

          {/* Note about reCAPTCHA */}
          <p className="text-sm text-gray-500 text-center">
            {/* Uncomment and add reCAPTCHA integration if needed:
            <script src="https://www.google.com/recaptcha/api.js" async defer></script>
            <div className="g-recaptcha" data-sitekey="YOUR_SITE_KEY"></div>
            */}
            Your information is secure and will never be shared.
          </p>
        </form>

        <style>{`
          @keyframes fade-in {
            from {
              opacity: 0;
              transform: translateY(-10px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          
          @keyframes shake {
            0%, 100% { transform: translateX(0); }
            10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
            20%, 40%, 60%, 80% { transform: translateX(5px); }
          }
          
          .animate-fade-in {
            animation: fade-in 0.3s ease-out;
          }
          
          .animate-shake {
            animation: shake 0.5s ease-in-out;
          }
        `}</style>
      </div>
    </section>
  )
}

export default ContactForm

