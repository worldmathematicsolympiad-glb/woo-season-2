import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Olympiads from './components/Olympiads';
import Format from './components/Format';
import Schedule from './components/Schedule';
import Awards from './components/Awards';
import RegisterForm from './components/RegisterForm';
import Footer from './components/Footer';
import SolarSystemBackground from './components/SolarSystemBackground';

// Grid overlay for the deep-space scientific feel
function GridOverlay() {
  return (
    <div
      className="fixed inset-0 z-[1] pointer-events-none"
      style={{
        backgroundImage: `
          linear-gradient(rgba(0, 240, 255, 0.022) 1px, transparent 1px),
          linear-gradient(90deg, rgba(0, 240, 255, 0.022) 1px, transparent 1px)
        `,
        backgroundSize: '80px 80px',
      }}
    />
  );
}

// Vignette overlay
function Vignette() {
  return (
    <div
      className="fixed inset-0 z-[2] pointer-events-none"
      style={{
        background: 'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,2,0.65) 100%)',
      }}
    />
  );
}

export default function App() {
  return (
    <div className="relative min-h-screen bg-black">
      {/* Canvas Solar System Background */}
      <SolarSystemBackground />

      {/* Overlays */}
      <GridOverlay />
      <Vignette />

      {/* Content layer */}
      <div className="relative z-10">
        <Navbar />

        <main>
          <Hero />

          {/* Section dividers */}
          <div className="relative z-10 h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent mx-4 sm:mx-16" />
          <About />

          <div className="relative z-10 h-px bg-gradient-to-r from-transparent via-purple-500/20 to-transparent mx-4 sm:mx-16" />
          <Olympiads />

          <div className="relative z-10 h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent mx-4 sm:mx-16" />
          <Format />

          <div className="relative z-10 h-px bg-gradient-to-r from-transparent via-purple-500/20 to-transparent mx-4 sm:mx-16" />
          <Schedule />

          <div className="relative z-10 h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent mx-4 sm:mx-16" />
          <Awards />

          <div className="relative z-10 h-px bg-gradient-to-r from-transparent via-yellow-500/20 to-transparent mx-4 sm:mx-16" />
          <RegisterForm />
        </main>

        <Footer />
      </div>
    </div>
  );
}
