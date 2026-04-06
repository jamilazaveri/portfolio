import { useEffect, useRef, useState } from 'react'
import './App.css'
// The correct extracts based on visual context
import cursorImg from './assets/extract_4.png' // Assumed Butterfly
import londonTower from './assets/extract_2.png' // Big Ben
import moon from './assets/extract_7.png' // Moon
import books from './assets/extract_5.png' // Assumed Books
import userRose from './assets/user_rose.png' // Flowers
import userAngel from './assets/user_angel.png'
import extra1 from './assets/extract_3.png'
import extra2 from './assets/extract_6.png'
import dandelionImg from './assets/dandelion.png'

const FadeUpSection = ({ children, className = '', delayClass = '' }) => {
  const domRef = useRef()

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
        } else {
          entry.target.classList.remove('is-visible')
        }
      })
    }, { threshold: 0.15 })
    
    if (domRef.current) observer.observe(domRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={domRef} className={`fade-up-on-scroll ${delayClass} ${className}`}>
      {children}
    </div>
  )
}

const ButterflyCursor = () => {
  const [pos, setPos] = useState({ x: -100, y: -100 })
  useEffect(() => {
    const move = (e) => setPos({ x: e.clientX, y: e.clientY })
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [])
  
  return (
    <img 
      src={cursorImg} 
      className="butterfly-cursor" 
      style={{ left: pos.x, top: pos.y }} 
      alt="custom cursor" 
      draggable="false"
    />
  )
}

const DraggableSticker = ({ src, className, delayClass = '' }) => {
  const domRef = useRef()
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isDragging, setIsDragging] = useState(false)
  const dragStart = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => e.isIntersecting ? e.target.classList.add('is-visible') : e.target.classList.remove('is-visible'))
    }, { threshold: 0.15 })
    if (domRef.current) observer.observe(domRef.current)
    return () => observer.disconnect()
  }, [])

  const handleStart = (clientX, clientY) => {
    setIsDragging(true)
    dragStart.current = { x: clientX - position.x, y: clientY - position.y }
  }

  const handleMove = (clientX, clientY) => {
    if (!isDragging) return
    setPosition({ x: clientX - dragStart.current.x, y: clientY - dragStart.current.y })
  }

  const handleEnd = () => setIsDragging(false)

  const onMouseDown = (e) => handleStart(e.clientX, e.clientY)
  const onTouchStart = (e) => handleStart(e.touches[0].clientX, e.touches[0].clientY)

  useEffect(() => {
    const onMouseMove = (e) => handleMove(e.clientX, e.clientY)
    const onTouchMove = (e) => handleMove(e.touches[0].clientX, e.touches[0].clientY)
    
    if (isDragging) {
      window.addEventListener('mousemove', onMouseMove)
      window.addEventListener('mouseup', handleEnd)
      window.addEventListener('touchmove', onTouchMove, { passive: false })
      window.addEventListener('touchend', handleEnd)
    }
    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mouseup', handleEnd)
      window.removeEventListener('touchmove', onTouchMove)
      window.removeEventListener('touchend', handleEnd)
    }
  }, [isDragging, position])

  return (
    <div 
      ref={domRef} 
      className={`draggable-sticker-wrapper fade-up-on-scroll ${delayClass} ${className}`}
      onMouseDown={onMouseDown}
      onTouchStart={onTouchStart}
      style={{
         position: 'absolute',
         transform: `translate(${position.x}px, ${position.y}px)`,
         cursor: isDragging ? 'grabbing' : 'grab',
         zIndex: isDragging ? 50 : 1,
         touchAction: 'none' // Prevent scrolling while dragging
      }}
    >
      <img src={src} className="draggable-sticker-img" alt="sticker" draggable="false" />
    </div>
  )
}

import envelopeCutout from './assets/envelope_cutout.png'
import userPolaroid from './assets/jamila_polaroid.jpg'

const AboutEnvelope = () => {
  const [open, setOpen] = useState(false)
  
  const vintagePaperBase = {
    width: '280px', left: '20px', padding: '20px 20px', 
    boxShadow: 'inset 0 0 50px rgba(139,69,19,0.15), 0 5px 15px rgba(0,0,0,0.15)',
    fontFamily: 'var(--font-heading)',
    background: 'radial-gradient(circle at 30% 20%, #f7efe1 0%, #ecd6b8 100%)',
    boxSizing: 'border-box'
  }

  return (
    <div className="envelope-wrapper" onClick={() => setOpen(!open)} style={{
      width: '320px', height: '220px', margin: '4rem auto 10rem', position: 'relative', cursor: 'pointer'
    }}>
      
      {/* Container that slides up */}
      <div className={`letter-container ${open ? 'letter-slide-out' : ''}`} style={{
         position: 'absolute', top: '10px', zIndex: 1, left: 0,
         transformStyle: 'preserve-3d', perspective: '1200px'
      }}>
         {/* TOP FOLD */}
         <div style={{
             ...vintagePaperBase, position: 'absolute', top: 0, 
             borderTopLeftRadius: '4px', borderTopRightRadius: '4px',
             borderBottom: '1px dashed rgba(139,69,19,0.2)'
         }}>
             <p style={{margin: 0, fontSize: '0.90rem', color: '#5c4335', lineHeight: '1.6', textAlign: 'left'}}>
               <strong>Hi, I'm Jamila 🌸</strong> — I grew up loving stories, and somewhere along the way I realized code is just another way to tell them. I'm a CSE undergrad specializing in AI &amp; Machine Learning, and I find joy in the quiet things: a good book, a clean codebase, a problem finally solved.
             </p>
         </div>

         {/* BOTTOM FOLD */}
         <div className={`letter-bottom-fold ${open ? 'unfold' : ''}`} style={{
             ...vintagePaperBase, position: 'absolute', top: '100%', 
             borderBottomLeftRadius: '4px', borderBottomRightRadius: '4px',
             background: 'radial-gradient(circle at 80% 80%, #f7efe1 0%, #e2cdad 100%)',
             transformOrigin: 'top center',
             transform: 'rotateX(180deg)' // folded UP by default!
         }}>
             <p style={{margin: 0, fontSize: '0.90rem', color: '#5c4335', lineHeight: '1.6', textAlign: 'left'}}>
               I build backends with PyFlask, make sense of data with Python and MySQL, and I'm currently exploring C++ and JavaScript. I bring the same energy I bring to reading a great book to every project I build — I always want to know what happens next.
             </p>
         </div>
      </div>

      {/* Polaroid Container */}
      <div className={`polaroid-paper ${open ? 'polaroid-pop' : ''}`} style={{
         position: 'absolute', top: '10px', left: '40px', zIndex: 2,
         width: '160px', padding: '10px 10px 40px', background: 'white',
         boxShadow: '0 4px 15px rgba(0,0,0,0.15)',
         fontFamily: 'var(--font-heading)',
         boxSizing: 'border-box'
      }}>
         <img src={userPolaroid} style={{width: '100%', display: 'block'}} alt="Jamila" />
         <p style={{position: 'absolute', bottom: '10px', width: '100%', left: 0, textAlign: 'center', margin: 0, fontSize: '1.1rem', color: '#333'}}>Me! ✨</p>
      </div>

      {/* Envelope Cutout Image (Z-Index 5) overlaying the letter */}
      <img src={envelopeCutout} style={{
         position: 'relative', width: '360px', left: '-20px', zIndex: 5, pointerEvents: 'none', filter: 'drop-shadow(2px 8px 12px rgba(0,0,0,0.2))'
      }} alt="Vintage Envelope Stack" />

      <p style={{
        position: 'absolute', bottom: '-120px', width: '100%', textAlign: 'center', 
        fontFamily: 'var(--font-heading)', fontStyle: 'italic', color: '#8b7355', margin: 0
      }}>Tap to pull &amp; unfold letter</p>
    </div>
  )
}

function App() {
  return (
    <div className="portfolio-container">
      <ButterflyCursor />
      
      {/* Downsized, less congested Fixed Corner Stickers */}
      <img src={londonTower} className="corner-sticker sticker-tower" alt="London Tower" />
      <img src={books} className="corner-sticker sticker-books" alt="Vintage Books" />
      <img src={userRose} className="corner-sticker sticker-flowers" alt="Vintage Roses" />

      <nav className="nav">
        <div className="logo">Jamila.</div>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#currently">Currently</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <main>
        {/* Section 1: About Me */}
        <section id="about" className="hero-section" style={{position: 'relative'}}>
          <FadeUpSection className="hero-content">
            <h1 className="hero-title">
              Hi, I'm <span className="highlight-text">Jamila</span>.
            </h1>
            <p className="hero-subtitle">
              A CSE (AIML) undergrad who loves exploring, learning, and building things. I'm a reader, writer, and coder at heart.
            </p>

            <AboutEnvelope />

            <div className="hero-cta" style={{marginTop: '0.5rem'}}>
              <a href="#projects" className="btn-primary">See My Work</a>
              <a href="#contact" className="btn-secondary">Say Hello</a>
            </div>
          </FadeUpSection>
        </section>

        {/* Section 2: Projects */}
        <section id="projects" className="bento-section" style={{position: 'relative', overflow: 'visible'}}>
          <div className="section-header-container" style={{position: 'relative', textAlign: 'center', marginBottom: '4rem'}}>
            <FadeUpSection>
              <h2 className="built-heading">
                What I've <span className="built-highlight">Built</span>
              </h2>
            </FadeUpSection>
            <DraggableSticker src={userAngel} className="draggable-angel-precise" delayClass="delay-2" />
          </div>
          
          <div className="bento-grid">
            <FadeUpSection className="glass-panel bento-card">
              <div className="card-content">
                <h3>Personal Finance Tracker</h3>
                <p>Tracking expenses and managing budgets intuitively.</p>
              </div>
            </FadeUpSection>
            
            <FadeUpSection className="glass-panel bento-card" delayClass="delay-1">
              <div className="card-content">
                <h3>Bill Generator</h3>
                <p>A quick and easy way to generate automated billing receipts.</p>
              </div>
            </FadeUpSection>
            
            <FadeUpSection className="glass-panel bento-card">
              <div className="card-content">
                <h3>Library Management System</h3>
                <p>Organizing books, users, and borrowing systems digitally.</p>
              </div>
            </FadeUpSection>
            
            <FadeUpSection className="glass-panel bento-card" delayClass="delay-1">
              <div className="card-content">
                <h3>Backend for Websites</h3>
                <p>Robust and scalable backend architectures to support web apps.</p>
              </div>
            </FadeUpSection>
          </div>
        </section>

        {/* Section 3: Currently */}
        <section id="currently" className="currently-section" style={{position: 'relative'}}>
          <DraggableSticker src={extra2} className="draggable-extra2" delayClass="delay-2" />
          <FadeUpSection className="section-header">
            <h2><span className="highlight-text">Currently</span> Up To</h2>
          </FadeUpSection>
          
          <FadeUpSection className="currently-content glass-panel" delayClass="delay-1">
            <ul className="currently-list">
              <li><span>🌱</span> Learning the ins and outs of <strong>C++</strong></li>
              <li><span>⚙️</span> Building scalable backends with <strong>PyFlask</strong></li>
              <li><span>🎨</span> Exploring frontend magic with <strong>JavaScript</strong></li>
              <li><span>🧠</span> Diving deeper into core <strong>AIML concepts</strong></li>
              <li><span>📚</span> Always reading something new and intriguing</li>
            </ul>
          </FadeUpSection>
        </section>

      </main>

      <FadeUpSection delayClass="delay-2">
        <footer id="contact" className="footer">
          <h2>Let's <span className="highlight-text">connect</span>.</h2>
          <div className="contact-links">
            <a href="mailto:hello@jamilazaveri.com" className="contact-link">Email</a>
            <a href="https://github.com/placeholder" className="contact-link">GitHub</a>
            <a href="https://linkedin.com/in/placeholder" className="contact-link">LinkedIn</a>
          </div>
          <p className="copyright">&copy; {new Date().getFullYear()} Jamila Zaveri. Built with warmth.</p>
        </footer>
      </FadeUpSection>
    </div>
  )
}

export default App
