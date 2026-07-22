import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Loader from './components/Loader';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Solutions from './components/Solutions';
import Roadmap from './components/Roadmap';
import IntakeForms from './components/IntakeForms';
import { Footer } from './components/Footer';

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
          <Solutions />
          <Roadmap />
          <IntakeForms />
        </main>
        <Footer />
      </motion.div>
    </>
  );
}

export default App;
