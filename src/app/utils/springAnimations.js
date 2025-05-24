import {
  useSpring,
  useTrail,
  useChain,
  useSpringRef,
  config,
} from "@react-spring/web";
import { useEffect, useRef, useState } from "react";

/**
 * Advanced Western Animation System using React Spring
 * Provides physics-based animations with realistic paper effects
 */

// Custom spring configurations for western effects
export const westernSprings = {
  // Paper unrolling effect - slow and realistic
  paperUnroll: {
    tension: 80,
    friction: 60,
    mass: 1.2,
    clamp: false,
  },

  // Wanted poster reveal - dramatic entrance
  wantedReveal: {
    tension: 120,
    friction: 50,
    mass: 0.8,
    velocity: 0.02,
  },

  // Bouncy saloon doors effect
  saloonBounce: {
    tension: 300,
    friction: 25,
    mass: 0.5,
  },

  // Dust particle floating
  dustFloat: {
    tension: 50,
    friction: 80,
    mass: 2,
    precision: 0.001,
  },

  // Quick draw fast interaction
  quickDraw: {
    tension: 400,
    friction: 30,
    mass: 0.3,
  },

  // Gentle breeze swaying
  breeze: {
    tension: 30,
    friction: 100,
    mass: 3,
  },
};

/**
 * Paper Roll Animation Hook
 * Creates realistic paper unrolling effect with physics
 */
export const usePaperRoll = (trigger = true, delay = 0) => {
  const springRef = useSpringRef();

  const paperSpring = useSpring({
    ref: springRef,
    from: {
      transform: "rotateX(-90deg) rotateY(45deg) rotateZ(-15deg) scale(0.1)",
      opacity: 0,
      clipPath: "polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)",
      filter: "sepia(80%) contrast(1.2) brightness(0.9)",
    },
    to: {
      transform: "rotateX(0deg) rotateY(0deg) rotateZ(0deg) scale(1)",
      opacity: 1,
      clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
      filter: "sepia(40%) contrast(1.1) brightness(1)",
    },
    config: westernSprings.paperUnroll,
    delay: delay,
  });

  useEffect(() => {
    if (trigger) {
      springRef.start();
    }
  }, [trigger, springRef]);

  return paperSpring;
};

/**
 * Wanted Poster Staging Animation
 * Multi-stage reveal with realistic timing
 */
export const useWantedPosterStaging = (trigger = true) => {
  const backgroundRef = useSpringRef();
  const posterRef = useSpringRef();
  const contentRef = useSpringRef();
  const portraitRef = useSpringRef();

  // Stage 1: Background dust cloud
  const backgroundSpring = useSpring({
    ref: backgroundRef,
    from: { opacity: 0, scale: 0.8 },
    to: { opacity: 1, scale: 1 },
    config: westernSprings.dustFloat,
  });

  // Stage 2: Poster paper unfurls
  const posterSpring = useSpring({
    ref: posterRef,
    from: {
      transform: "scale(0.1) rotateZ(-45deg)",
      opacity: 0,
      clipPath: "circle(0% at 50% 50%)",
    },
    to: {
      transform: "scale(1) rotateZ(0deg)",
      opacity: 1,
      clipPath: "circle(100% at 50% 50%)",
    },
    config: westernSprings.wantedReveal,
  });

  // Stage 3: Content typewriter effect
  const contentSpring = useSpring({
    ref: contentRef,
    from: { opacity: 0, transform: "translateY(50px)" },
    to: { opacity: 1, transform: "translateY(0px)" },
    config: westernSprings.quickDraw,
  });

  // Stage 4: Portrait dramatic reveal
  const portraitSpring = useSpring({
    ref: portraitRef,
    from: {
      opacity: 0,
      transform: "scale(0.5) rotateY(180deg)",
      filter: "grayscale(100%) sepia(80%) contrast(1.5) brightness(0.7)",
    },
    to: {
      opacity: 1,
      transform: "scale(1) rotateY(0deg)",
      filter: "grayscale(80%) sepia(60%) contrast(1.3) brightness(0.8)",
    },
    config: westernSprings.wantedReveal,
  });

  // Chain animations for cinematic effect
  useChain(
    trigger ? [backgroundRef, posterRef, contentRef, portraitRef] : [],
    [0, 0.3, 0.8, 1.2],
    1000
  );

  return {
    backgroundSpring,
    posterSpring,
    contentSpring,
    portraitSpring,
  };
};

/**
 * Interactive Hover Effects for Wanted Poster
 */
export const useInteractiveWantedPoster = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const hoverSpring = useSpring({
    transform: isHovered
      ? `perspective(1000px) rotateX(${mousePosition.y * 0.05}deg) rotateY(${
          mousePosition.x * 0.05
        }deg) scale(1.02)`
      : "perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)",
    boxShadow: isHovered
      ? "20px 20px 60px rgba(0,0,0,0.8), inset 0 0 30px rgba(139,69,19,0.3)"
      : "10px 10px 30px rgba(0,0,0,0.5), inset 0 0 15px rgba(139,69,19,0.1)",
    config: westernSprings.quickDraw,
  });

  const rippleSpring = useSpring({
    transform: isHovered ? "scale(1.1)" : "scale(1)",
    opacity: isHovered ? 0.7 : 0,
    config: westernSprings.saloonBounce,
  });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setMousePosition({ x, y });
  };

  return {
    hoverSpring,
    rippleSpring,
    handlers: {
      onMouseEnter: () => setIsHovered(true),
      onMouseLeave: () => setIsHovered(false),
      onMouseMove: handleMouseMove,
    },
  };
};

/**
 * Floating Dust Particles System
 */
export const useFloatingDust = (count = 50) => {
  const [particles] = useState(() =>
    Array.from({ length: count }, (_, i) => ({
      id: i,
      size: Math.random() * 4 + 2,
      initialX: Math.random() * 100,
      initialY: Math.random() * 100,
      speed: Math.random() * 0.5 + 0.2,
      opacity: Math.random() * 0.6 + 0.2,
      rotationSpeed: Math.random() * 2 - 1,
    }))
  );

  const dustTrail = useTrail(particles.length, {
    from: { opacity: 0, transform: "translate3d(0,0,0) rotate(0deg)" },
    to: {
      opacity: 1,
      transform: `translate3d(0,-100vh,0) rotate(360deg)`,
    },
    config: westernSprings.dustFloat,
    loop: true,
    reset: true,
  });

  return { particles, dustTrail };
};

/**
 * Typewriter Effect Hook for Western Text
 */
export const useTypewriter = (text, speed = 100, startDelay = 0) => {
  const [displayText, setDisplayText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex < text.length) {
      const timeout = setTimeout(
        () => {
          setDisplayText((prev) => prev + text[currentIndex]);
          setCurrentIndex((prev) => prev + 1);
        },
        currentIndex === 0 ? startDelay : speed
      );

      return () => clearTimeout(timeout);
    }
  }, [currentIndex, text, speed, startDelay]);

  const cursorSpring = useSpring({
    opacity: currentIndex < text.length ? [0, 1, 0] : 0,
    config: { duration: 500 },
    loop: currentIndex < text.length,
  });

  return { displayText, cursorSpring, isComplete: currentIndex >= text.length };
};

/**
 * Advanced Parallax Effect with Physics
 */
export const useWesternParallax = (intensity = 0.1) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const parallaxSpring = useSpring({
    transform: `translate3d(${mousePos.x * intensity}px, ${
      mousePos.y * intensity
    }px, 0)`,
    config: westernSprings.breeze,
  });

  useEffect(() => {
    const handleMouseMove = (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 100;
      const y = (e.clientY / window.innerHeight - 0.5) * 100;
      setMousePos({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return parallaxSpring;
};

/**
 * Aging Paper Effect Generator
 */
export const generatePaperTexture = () => ({
  background: `
    radial-gradient(circle at 20% 80%, rgba(139,69,19,0.1) 0%, transparent 50%),
    radial-gradient(circle at 80% 20%, rgba(160,82,45,0.08) 0%, transparent 50%),
    radial-gradient(circle at 40% 40%, rgba(139,69,19,0.05) 0%, transparent 50%),
    linear-gradient(45deg, rgba(222,184,135,0.95) 0%, rgba(245,245,220,0.98) 100%)
  `,
  backgroundSize: "300px 300px, 200px 200px, 400px 400px, 100% 100%",
  backgroundPosition: "0% 0%, 100% 100%, 50% 50%, 0% 0%",
});

/**
 * Western Bullet Hole Animation
 */
export const useBulletHole = (trigger = false) => {
  const bulletSpring = useSpring({
    from: {
      scale: 0,
      rotate: 0,
      opacity: 0,
    },
    to: trigger
      ? [
          { scale: 1.5, rotate: 180, opacity: 1 },
          { scale: 1, rotate: 360, opacity: 0.8 },
        ]
      : { scale: 0, rotate: 0, opacity: 0 },
    config: westernSprings.quickDraw,
  });

  return bulletSpring;
};

/**
 * Wanted Poster Aging Animation
 */
export const useAgingEffect = (active = true) => {
  const agingSpring = useSpring({
    filter: active
      ? "sepia(60%) contrast(1.2) brightness(0.9) hue-rotate(20deg)"
      : "sepia(80%) contrast(1.5) brightness(0.7) hue-rotate(30deg)",
    config: { duration: 2000 },
    loop: { reverse: true },
  });

  return agingSpring;
};
