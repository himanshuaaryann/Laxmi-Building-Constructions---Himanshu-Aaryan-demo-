import { useState, useEffect, useRef, useCallback } from 'react';
import Preloader from './components/Preloader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Legacy from './components/Legacy';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import Comparison from './components/Comparison';
import Projects from './components/Projects';
import Waterproofing from './components/Waterproofing';
import Experience from './components/Experience';
import Process from './components/Process';
import Testimonials from './components/Testimonials';
import ServiceAreas from './components/ServiceAreas';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import DemoLock from './components/DemoLock';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [isLocked, setIsLocked] = useState(false);
  const mainRef = useRef<HTMLDivElement>(null);
  const lockTriggered = useRef(false);

  const handlePreloaderComplete = useCallback(() => {
    setLoading(false);
  }, []);

  useEffect(() => {
    if (loading) return;

    const handleScroll = () => {
      if (lockTriggered.current || isLocked) return;

      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;
      const scrollPercent = scrollY / (docHeight - windowHeight);

      // Trigger lock after scrolling through approximately first 4-5 major sections
      // This is roughly 35-40% of the page
      if (scrollPercent > 0.35) {
        lockTriggered.current = true;
        setIsLocked(true);
        // Prevent scrolling when locked
        document.body.style.overflow = 'hidden';
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.body.style.overflow = '';
    };
  }, [loading, isLocked]);

  // Unlock handler
  useEffect(() => {
    if (!isLocked) {
      document.body.style.overflow = '';
    }
  }, [isLocked]);

  return (
    <>
      {loading && <Preloader onComplete={handlePreloaderComplete} />}

      <div className={`transition-all duration-700 ${isLocked ? 'blur-lock' : ''}`}>
        <Navbar />

        <main ref={mainRef}>
          <Hero />
          <Legacy />
          <Services />
          <WhyChooseUs />
          <Comparison />
          <Projects />
          <Waterproofing />
          <Experience />
          <Process />
          <Testimonials />
          <ServiceAreas />
          <FAQ />
          <Contact />
        </main>

        <Footer />
      </div>

      <DemoLock isLocked={isLocked} />
    </>
  );
}
