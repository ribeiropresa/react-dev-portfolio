import React, { useState, useRef } from 'react'
import { projects, categories } from '../../data/projects'
import { Briefcase, Sparkles, Target, Globe, Palette, Zap, ChevronLeft, ChevronRight } from 'lucide-react'
import FadeIn from '../animations/FadeIn'

const Projects = () => {

  const [activeCategory, setActiveCategory] = useState('all')
  const [currentIndex, setCurrentIndex] = useState(0)
  const scrollContainerRef = useRef(null)

  const filteredProjects = activeCategory === 'all'
    ? projects
    : projects.filter(project => project.category === activeCategory)
  
  // reset carousel when category changes
  const handleCategoryChange = (category) => {
    setActiveCategory(category)
    setCurrentIndex(0)
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ left: 0, behavior: 'smooth' })
    }
  }

  const nextSlide = () => {
    const maxIndex = Math.max(0, filteredProjects.length - 3)
    const newIndex = Math.min(currentIndex + 1, maxIndex)
    scrollToIndex(newIndex)
  }

  const prevSlide = () => {
    const newIndex = Math.max(currentIndex - 1, 0)
    scrollToIndex(newIndex)
  }

  // category icons mapping
  const categoryIcons = {
    'all': Target,
    'web apps': Globe,
    'ui components': Palette,
    'full stack': Zap
  }

  return (
    <section id='projects' className=''>
      <div className=''>
        <div className='' />
        <div className='' />
        <div className='' />
      </div>

      <div>
        <FadeIn delay={0}>
          <div className=''>
            <div className=''>
              <Briefcase className='' />
              <span className=''>my work</span>  
            </div>

            <h2 className=''>features projects</h2>
            <p className=''>showcasing my best work and achievements</p>
          </div>
        </FadeIn>

        {/* category filter */}
        <FadeIn delay={100}>
          <div className=''>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => handleCategoryChange(category)}
                className={`group relative px=6 py-3 rounded-full font-medium transition-all duration-300 ${activeCategory === category
                  ? 'text-white'
                  : 'text-white/60 hover:text-white'
                }`}
              >
                <div className={`absolute inset-0 rounded-full transition-all duration-300 ${activeCategory === category
                  ? 'bg-primary/10 opacity-100'
                  : 'bg-white/5 border border-white/10 group-hover:bg-white/10'
                }`} 
                />
                <div className=''>
                  {React.createElement(categoryIcons[category], {className:'w-4 h-4'})}
                  <span className=''>{category}</span>
                </div>

                {activeCategory === category && (
                  <div className='' />
                )}
              </button>
            ))}
          </div>
        </FadeIn>

        {/* projects carousel */}
        <FadeIn delay={200}>
            <div className=''>
              <div
                ref={scrollContainerRef}
                className=''
              >
                <div className=''>
                  {filteredProjects.map((project, index) => (
                    <div
                      key={project.id}
                      className=''
                    >
                      <ProjectCard project={project} />
                    </div>
                  ))}
                </div>
              </div>

              {/* navigation arrows */}
              {filteredProjects.length > 3 && (
                <>
                  <button
                    onClick={prevSlide}
                    disabled={currentIndex === 0}
                    className=''
                    aria-label='previous projects'
                  >
                    <ChevronLeft className='' />
                  </button>

                  <button
                    onClick={nextSlide}
                    disabled={currentIndex === filteredProjects}
                    className=''
                    aria-label='next projects'
                  >
                    <ChevronRight className='' />
                  </button>
                </>
              )}
            </div>
        </FadeIn>
      </div>
    </section>
  )
}

export default Projects