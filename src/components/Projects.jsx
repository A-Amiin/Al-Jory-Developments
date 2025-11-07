import { useState } from 'react'
import useStore from '../store/useStore'
import { useIntersectionObserver } from '../hooks/useIntersectionObserver'

const Projects = () => {
  const { openModal } = useStore()
  const [sectionRef, isSectionVisible] = useIntersectionObserver({
    threshold: 0.1,
    rootMargin: '-50px',
  })

  // Sample project data - replace with real data
  const projects = [
    {
      id: 1,
      title: 'Luxury Residential Complex',
      description: 'A modern residential development featuring state-of-the-art amenities and sustainable design.',
      features: [
        '500+ units across 10 buildings',
        'Green spaces and parks',
        'Modern architecture',
        'Smart home technology',
      ],
      videoUrl: 'https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4', // Replace with actual video URL
      imageUrl: '/api/placeholder/800/450', // Placeholder
      reversed: false,
    },
    {
      id: 2,
      title: 'Commercial Plaza Development',
      description: 'A vibrant commercial hub designed to serve the community with retail, dining, and office spaces.',
      features: [
        'Multi-purpose commercial spaces',
        'Parking facilities',
        'Modern infrastructure',
        'Prime location access',
      ],
      videoUrl: 'https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4', // Replace with actual video URL
      imageUrl: '/api/placeholder/800/450', // Placeholder
      reversed: true,
    },
  ]

  const handleProjectClick = (project) => {
    openModal({
      type: 'project',
      data: project,
    })
  }

  return (
    <section
      id="projects"
      ref={sectionRef}
      className={`py-20 px-4 sm:px-6 lg:px-8 bg-secondary/5 transition-all duration-1000 ${isSectionVisible ? 'opacity-100' : 'opacity-0'
        }`}
    >
      <div className="container mx-auto max-w-7xl">
        <div
          className={`text-center mb-12 transition-all duration-1000 delay-200 ${isSectionVisible
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-10'
            }`}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary mb-4">
            Previous Work
          </h2>
          <div className="w-24 h-1 bg-accent mx-auto mb-4"></div>
          <p className="text-lg text-gray-700 max-w-2xl mx-auto">
            Explore our portfolio of successful projects that showcase our
            commitment to quality and innovation
          </p>
        </div>

        <div className="space-y-16">
          {projects.map((project, index) => {
            const [projectRef, isProjectVisible] = useIntersectionObserver({
              threshold: 0.2,
              rootMargin: '-50px',
            })

            return (
              <div
                key={project.id}
                ref={projectRef}
                className={`flex flex-col ${project.reversed ? 'md:flex-row-reverse' : 'md:flex-row'
                  } gap-8 items-center bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-500 cursor-pointer transform hover:scale-[1.02] ${isProjectVisible
                    ? 'opacity-100 translate-x-0'
                    : `opacity-0 ${project.reversed ? 'translate-x-10' : '-translate-x-10'}`
                  }`}
                style={{ transitionDelay: `${index * 200}ms` }}
                onClick={() => handleProjectClick(project)}
              >
                {/* Video/Image Column */}
                <div className="w-full md:w-1/2 relative group">
                  <div className="relative aspect-video bg-gray-200 overflow-hidden">
                    <video
                      className="w-full h-full object-cover"
                      controls={false}
                      muted
                      playsInline
                      poster={project.imageUrl}
                      loading="lazy"
                    >
                      <source src={project.videoUrl} type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                    <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors duration-300 flex items-center justify-center">
                      <div className="bg-white/90 rounded-full p-4 transform group-hover:scale-110 transition-transform duration-300">
                        <svg
                          className="w-12 h-12 text-accent"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                          aria-hidden="true"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Content Column */}
                <div className="w-full md:w-1/2 p-6 sm:p-8">
                  <h3 className="text-2xl sm:text-3xl font-bold text-primary mb-4">
                    {project.title}
                  </h3>
                  <p className="text-gray-700 mb-6 leading-relaxed">
                    {project.description}
                  </p>
                  <ul className="space-y-2 mb-6">
                    {project.features.map((feature, index) => (
                      <li key={index} className="flex items-start">
                        <svg
                          className="w-5 h-5 text-accent mr-2 mt-0.5"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                          aria-hidden="true"
                        >
                          <path
                            fillRule="evenodd"
                            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                            clipRule="evenodd"
                          />
                        </svg>
                        <span className="text-gray-700">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    className="text-accent hover:text-accent-light font-semibold flex items-center group"
                    onClick={(e) => {
                      e.stopPropagation()
                      handleProjectClick(project)
                    }}
                    aria-label={`View details for ${project.title}`}
                  >
                    View Details
                    <svg
                      className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Projects

