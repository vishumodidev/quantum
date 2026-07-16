import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustedCompanies from './components/TrustedCompanies';
import Statistics from './components/Statistics';
import Features from './components/Features';
import Solutions from './components/Solutions';
import Services from './components/Services';
import Benefits from './components/Benefits';
import Industries from './components/Industries';
import HowItWorks from './components/HowItWorks';
import Dashboard from './components/Dashboard';
import Timeline from './components/Timeline';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import FAQ from './components/FAQ';
import Blog from './components/Blog';
import About from './components/About';
import Contact from './components/Contact';
import { Newsletter, CTA, Footer } from './components/Footer';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence>{loading && <Loader />}</AnimatePresence>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: loading ? 0 : 1 }}
        transition={{ duration: 0.8 }}
        className="relative min-h-screen bg-ink-950 noise"
      >
        <Navbar />
        <main>
          <Hero />
          <TrustedCompanies />
          <Statistics />
          <Features />
          <Solutions />
          <Services />
          <Benefits />
          <Industries />
          <HowItWorks />
          <Dashboard />
          <Timeline />
          <Testimonials />
          <Pricing />
          <FAQ />
          <Blog />
          <Newsletter />
          <CTA />
          <About />
          <Contact />
        </main>
        <Footer />
      </motion.div>
    </>
  );
}

export default App;
