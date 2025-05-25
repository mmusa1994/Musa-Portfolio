"use client";
import { portfolioData } from "@/app/data/portfolio-data";
import TechBackground from "./components/TechBackground";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Projects from "./components/Projects";
import About from "./components/About";
import Contact from "./components/Contact";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <Navbar data={portfolioData.navigation} />

      {/* Hero Section with Tech Background */}
      <section id="hero">
        <TechBackground>
          <Hero data={portfolioData.hero} />
        </TechBackground>
      </section>

      {/* Services Section */}
      <Services data={portfolioData.services} />

      {/* Projects Section */}
      <Projects data={portfolioData.projects} />

      {/* About Section */}
      <About data={portfolioData.about} />

      {/* Contact Section */}
      <Contact data={portfolioData.contact} />

      {/* Footer - Responsive */}
      <footer className="bg-black/50 backdrop-blur-md border-t border-gray-800/50 py-6 sm:py-8">
        <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400 font-mono text-xs sm:text-sm">
            {portfolioData.footer.copyright}
          </p>
          <p className="text-gray-500 font-mono text-xs mt-1 sm:mt-2 px-2">
            {portfolioData.footer.tagline}
          </p>
        </div>
      </footer>
    </div>
  );
}
