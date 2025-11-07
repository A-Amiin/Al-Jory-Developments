import { useIntersectionObserver } from '../hooks/useIntersectionObserver'

const About = () => {
  const [sectionRef, isIntersecting] = useIntersectionObserver({
    threshold: 0.1,
    rootMargin: '-50px',
  })

  const [cardRef1, isCardVisible1] = useIntersectionObserver({
    threshold: 0.3,
    rootMargin: '-50px',
  })

  const [cardRef2, isCardVisible2] = useIntersectionObserver({
    threshold: 0.3,
    rootMargin: '-50px',
  })

  const [cardRef3, isCardVisible3] = useIntersectionObserver({
    threshold: 0.3,
    rootMargin: '-50px',
  })

  const values = [
    {
      title: 'Excellence',
      description: 'Uncompromising quality in every project we undertake',
      icon: (
        <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ),
      ref: cardRef1,
      visible: isCardVisible1,
    },
    {
      title: 'Innovation',
      description: 'Cutting-edge solutions and modern design approaches',
      icon: (
        <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 20 20">
          <path d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" />
        </svg>
      ),
      ref: cardRef2,
      visible: isCardVisible2,
    },
    {
      title: 'Integrity',
      description: 'Transparent processes and honest communication',
      icon: (
        <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 20 20">
          <path
            fillRule="evenodd"
            d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
            clipRule="evenodd"
          />
        </svg>
      ),
      ref: cardRef3,
      visible: isCardVisible3,
    },
  ]

  return (
    <section
      id="about"
      ref={sectionRef}
      className={` py-20 px-4 sm:px-6 lg:px-8 bg-white transition-all duration-1000 ${
        isIntersecting ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}
    >
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary mb-4">
            About Us
          </h2>
          <div className="w-24 h-1 bg-accent mx-auto"></div>
        </div>

        <div
          className={`space-y-6 text-lg text-gray-700 leading-relaxed transition-all duration-1000 delay-200 ${
            isIntersecting
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-5'
          }`}
        >
          <p>
            Al-Jory Developments is a leading real estate development company
            committed to excellence, innovation, and creating communities that
            stand the test of time. With years of experience in the industry,
            we specialize in transforming visions into reality through
            thoughtful design and quality construction.
          </p>

          <p>
            Our mission is to build sustainable, beautiful, and functional
            spaces that enhance the lives of our clients and contribute
            positively to the communities we serve. We believe in integrity,
            transparency, and delivering projects that exceed expectations.
          </p>

          <p>
            From residential complexes to commercial developments, we approach
            each project with meticulous attention to detail and a commitment to
            environmental responsibility. Our team of experienced professionals
            works collaboratively to ensure every development meets the highest
            standards of quality and craftsmanship.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <div
              key={value.title}
              ref={value.ref}
              className={`text-center p-6 bg-secondary/10 rounded-lg hover:bg-secondary/20 transition-all duration-500 transform hover:scale-105 hover:shadow-lg ${
                value.visible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-10'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="flex justify-center mb-4 text-accent">
                {value.icon}
              </div>
              <h3 className="text-2xl font-bold text-accent mb-2">
                {value.title}
              </h3>
              <p className="text-gray-700">{value.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default About