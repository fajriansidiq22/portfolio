import { Analytics } from '@vercel/analytics/react';
import { ThemeProvider } from './context/ThemeContext';
import CosmicBackground from './components/CosmicBackground';
import CosmicAtmosphere from './components/CosmicAtmosphere';
import ScrollTelemetry from './components/ScrollTelemetry';
import Header from './sections/Header';
import Hero from './sections/Hero';
import About from './sections/About';
import Education from './sections/Education';
import Certifications from './sections/Certifications';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import Contact from './sections/Contact';
import Footer from './sections/Footer';

export default function App() {
  return (
    <ThemeProvider>
      <div className="relative min-h-screen bg-background text-on-surface">
        <a className="skip-link" href="#main">
          Lewati ke konten
        </a>
        <CosmicBackground />
        <CosmicAtmosphere />
        <ScrollTelemetry />
        <Header />
        <main id="main" tabIndex={-1} className="relative z-10 focus:outline-none">
          <Hero />
          <About />
          <Education />
          <Certifications />
          <Experience />
          <Projects />
          <Contact />
        </main>
        <Footer />
        <Analytics />
      </div>
    </ThemeProvider>
  );
}
