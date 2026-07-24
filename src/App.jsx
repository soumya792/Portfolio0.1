import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { resumeData } from './resumeData';
import Navbar from './components/Navbar';
import Home from './components/Home';
import About from './components/About';
import Skills from './components/Skill';
import Projects from './components/Project';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Loading from './components/Loading';
import Particles from './components/Particles';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 1100);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div className="relative min-h-screen overflow-hidden bg-glow text-white">
      <Particles />

      <AnimatePresence mode="wait">
        {loading ? (
          <Loading key="loading-screen" />
        ) : (
          <motion.div
            key="portfolio-app"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
              <Navbar />
            <main className="relative pt-24">
              <Home data={resumeData} />
              <About data={resumeData} />
              <Skills data={resumeData} />
              <Projects data={resumeData} />
              <Contact data={resumeData} />
            </main>
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;