import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Projects from './components/Projects';
import Journey from './components/Journey';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-cyberBg text-gray-300 relative select-none">
      {/* Scanline CRT overlay */}
      <div className="scanlines pointer-events-none" />

      {/* Navigation */}
      <Header />

      {/* Content */}
      <main className="flex-grow">
        <Hero />
        <Projects />
        <Journey />
        <About />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
