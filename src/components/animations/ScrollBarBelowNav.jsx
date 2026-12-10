import React, { useState, useEffect } from 'react'

const scrollBarBelowNav = ({ navbarHeight = 64 }) => {
  
  const [scrollProgress, setScrollProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight
      const currentScroll = window.scrollY
      const progress = totalScroll > 0 ? (currentScroll / totalScroll) * 100 : 0
      setScrollProgress(progress)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    handleScroll()

    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div
      className='fixed left-0 w-full z-50'
      style={{ 
        top: `${navbarHeight}px`,
        height: '4px',
        backgroundColor: 'transparent' 
      }}
    >
      <div 
        className='h-full transition-all duration-150'
        style={{ 
          width: `${scrollProgress}%`,
          background: 'linear-gradient(180deg, #8DFF69, #6FE047)' 
        }}
      />
    </div>
  )
}

export default scrollBarBelowNav