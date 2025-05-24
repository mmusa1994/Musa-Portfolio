// Western Movie-Style Animation Variants and Utilities
import { MotionValue, useTransform } from "framer-motion";

// Cinematic Western Entrance Animations
export const westernVariants = {
  // Tumbleweeds rolling in effect
  tumbleweed: {
    hidden: {
      x: -200,
      rotate: -180,
      opacity: 0,
      scale: 0.5,
    },
    visible: {
      x: 0,
      rotate: 0,
      opacity: 1,
      scale: 1,
      transition: {
        type: "spring",
        damping: 15,
        stiffness: 100,
        duration: 1.5,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  },

  // Gunslinger quick draw effect
  quickDraw: {
    hidden: {
      y: 100,
      opacity: 0,
      scale: 0.8,
      rotateX: -90,
    },
    visible: {
      y: 0,
      opacity: 1,
      scale: 1,
      rotateX: 0,
      transition: {
        type: "spring",
        damping: 20,
        stiffness: 150,
        duration: 0.8,
        ease: "easeOut",
      },
    },
  },

  // Saloon doors swinging effect
  saloonDoors: {
    hidden: {
      rotateY: -90,
      opacity: 0,
      transformOrigin: "left center",
    },
    visible: {
      rotateY: 0,
      opacity: 1,
      transition: {
        type: "spring",
        damping: 25,
        stiffness: 120,
        duration: 1.2,
      },
    },
  },

  // Desert mirage shimmer effect
  mirage: {
    hidden: {
      opacity: 0,
      y: 50,
      filter: "blur(10px)",
      scale: 1.1,
    },
    visible: {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      scale: 1,
      transition: {
        duration: 2,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  },

  // Horseback riding gallop effect
  gallop: {
    hidden: {
      x: "-100vw",
      opacity: 0,
      scale: 0.8,
    },
    visible: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        type: "spring",
        damping: 18,
        stiffness: 80,
        duration: 2,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  },

  // Gold nugget discovery effect
  goldRush: {
    hidden: {
      scale: 0,
      rotate: -180,
      opacity: 0,
      y: 100,
    },
    visible: {
      scale: 1,
      rotate: 0,
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        damping: 12,
        stiffness: 200,
        duration: 1.5,
        ease: "backOut",
      },
    },
  },

  // Staggered container for sequential reveals
  westernContainer: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
        duration: 0.8,
      },
    },
  },

  // Portrait revelation effect
  portraitReveal: {
    hidden: {
      scale: 0.8,
      opacity: 0,
      y: 50,
      filter: "sepia(100%) brightness(0.5)",
    },
    visible: {
      scale: 1,
      opacity: 1,
      y: 0,
      filter: "sepia(0%) brightness(1)",
      transition: {
        duration: 2,
        ease: [0.25, 0.46, 0.45, 0.94],
        filter: { duration: 3 },
      },
    },
  },
};

// Western-style hover effects
export const westernHoverEffects = {
  goldGlow: {
    scale: 1.05,
    filter: "drop-shadow(0 0 20px rgba(255, 215, 0, 0.8))",
    textShadow: "0 0 20px rgba(255, 215, 0, 0.6)",
    transition: { duration: 0.3 },
  },

  gunmetalShine: {
    scale: 1.02,
    boxShadow: "0 0 30px rgba(192, 192, 192, 0.5)",
    filter: "brightness(1.1) contrast(1.1)",
    transition: { duration: 0.3 },
  },

  leatherTexture: {
    scale: 1.03,
    filter: "sepia(20%) contrast(1.1) brightness(1.05)",
    transition: { duration: 0.4 },
  },
};

// Custom hook for western parallax effects
export const useWesternParallax = (mouseX, mouseY, intensity = 1) => {
  const xRange = [-20 * intensity, 20 * intensity];
  const yRange = [-10 * intensity, 10 * intensity];

  return {
    x: useTransform(mouseX, [0, 1], xRange),
    y: useTransform(mouseY, [0, 1], yRange),
  };
};

// Dust particle system
export const createDustParticles = (count = 50) => {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    size: Math.random() * 3 + 1,
    initialX: Math.random() * 100,
    initialY: Math.random() * 100,
    speed: Math.random() * 2 + 1,
    opacity: Math.random() * 0.5 + 0.1,
  }));
};

// Western typography animation
export const westernTextReveal = {
  hidden: {
    opacity: 0,
    y: 50,
    clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)",
  },
  visible: {
    opacity: 1,
    y: 0,
    clipPath: "polygon(0 0%, 100% 0%, 100% 100%, 0 100%)",
    transition: {
      duration: 1.5,
      ease: [0.25, 0.46, 0.45, 0.94],
      clipPath: { duration: 1.8 },
    },
  },
};

// Camera shutter effect for portrait
export const cameraShutter = {
  initial: {
    scaleY: 1,
    opacity: 1,
  },
  animate: {
    scaleY: [1, 0, 1],
    opacity: [1, 0.8, 1],
    transition: {
      duration: 0.6,
      ease: "easeInOut",
    },
  },
};

// Western badge/sheriff star animation
export const sheriffBadge = {
  hidden: {
    scale: 0,
    rotate: -360,
    opacity: 0,
  },
  visible: {
    scale: 1,
    rotate: 0,
    opacity: 1,
    transition: {
      type: "spring",
      damping: 10,
      stiffness: 150,
      duration: 2,
    },
  },
  hover: {
    rotate: [0, 10, -10, 0],
    scale: 1.1,
    filter: "drop-shadow(0 0 15px rgba(255, 215, 0, 0.8))",
    transition: { duration: 0.5 },
  },
};
