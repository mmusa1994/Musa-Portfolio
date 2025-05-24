"use client";
import { portfolioData } from "@/app/data/portfolio-data";
import TechBackground from "./components/TechBackground";
import Hero from "./components/Hero";

export default function Home() {
  return (
    <TechBackground>
      <Hero data={portfolioData.hero} />
      {/* Add other components here as needed */}
    </TechBackground>
  );
}
