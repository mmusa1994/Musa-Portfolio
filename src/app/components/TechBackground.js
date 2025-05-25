import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Icon } from "@iconify/react";

const TechBackground = ({ children }) => {
  const [cubes, setCubes] = useState([]);
  const [particles, setParticles] = useState([]);
  const [isMobile, setIsMobile] = useState(false);

  // Check if mobile on mount - efficient and clean
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 640);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Technology icons data with positions and accurate logos
  const techIcons = [
    {
      name: "AWS",
      icon: "logos:aws",
      x: "10%",
      y: "10%",
      xm: "10%",
      ym: "10%",
      delay: 0,
      color: "#FF9900",
    },
    {
      name: "Node.js",
      icon: "logos:nodejs-icon",
      x: "85%",
      y: "20%",
      xm: "35%",
      ym: "10%",
      delay: 0.5,
      color: "#339933",
    },
    {
      name: "JavaScript",
      icon: "logos:javascript",
      x: "10%",
      y: "30%",
      xm: "52%",
      ym: "10%",
      delay: 1,
      color: "#F7DF1E",
    },
    {
      name: "Git",
      icon: "logos:git-icon",
      x: "80%",
      y: "70%",
      xm: "20%",
      ym: "85%",
      delay: 1.5,
      color: "#F05032",
    },
    {
      name: "React",
      icon: "logos:react",
      x: "5%",
      y: "45%",
      xm: "20%",
      ym: "20%",
      delay: 2,
      color: "#61DAFB",
    },
    {
      name: "MySQL",
      icon: "logos:mysql-icon",
      x: "90%",
      y: "45%",
      xm: "40%",
      ym: "75%",
      delay: 2.5,
      color: "#4479A1",
    },
    {
      name: "TypeScript",
      icon: "logos:typescript-icon",
      x: "20%",
      y: "25%",
      xm: "70%",
      ym: "10%",
      delay: 3,
      color: "#3178C6",
    },
    {
      name: "Docker",
      icon: "logos:docker-icon",
      x: "75%",
      y: "85%",
      xm: "60%",
      ym: "75%",
      delay: 3.5,
      color: "#2496ED",
    },
    {
      name: "Next.js",
      icon: "logos:nextjs-icon",
      x: "12%",
      y: "55%",
      xm: "60%",
      ym: "20%",
      delay: 4,
      color: "#000000",
    },
    {
      name: "Shopify",
      icon: "logos:shopify",
      x: "77%",
      y: "33%",
      xm: "40%",
      ym: "85%",
      delay: 4.5,
      color: "#336791",
    },
    {
      name: "Remix",
      icon: "logos:remix-icon",
      x: "20%",
      y: "65%",
      xm: "42%",
      ym: "20%",
      delay: 5,
      color: "#FFFFFF",
    },
    {
      name: "MongoDB",
      icon: "logos:mongodb-icon",
      x: "82%",
      y: "55%",
      xm: "20%",
      ym: "75%",
      delay: 5.5,
      color: "#47A248",
    },
  ];

  // Generate random values only on client side
  useEffect(() => {
    // Generate cubes
    const generatedCubes = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 30 + 15,
      delay: Math.random() * 5,
      duration: Math.random() * 15 + 10,
    }));
    setCubes(generatedCubes);

    // Generate particles
    const generatedParticles = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      width: Math.random() * 3 + 1,
      height: Math.random() * 3 + 1,
      duration: Math.random() * 15 + 10,
      delay: Math.random() * 5,
    }));
    setParticles(generatedParticles);
  }, []);

  const floatingVariants = {
    animate: {
      y: [-15, 15, -15],
      x: [-8, 8, -8],
      rotate: [0, 20, 0],
      transition: {
        duration: 12,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  const cubeVariants = {
    animate: {
      rotateX: [0, 10, 0],
      rotateY: [0, 10, 0],
      rotateZ: [0, 5, 0],
      scale: [0.8, 1.1, 0.8],
      transition: {
        duration: 20,
        repeat: Infinity,
        ease: "linear",
      },
    },
  };

  const pulseVariants = {
    animate: {
      scale: [1, 1.3, 1],
      opacity: [0.2, 0.6, 0.2],
      transition: {
        duration: 5,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-8 relative overflow-hidden">
      {/* Tertiary ultra-smooth layer */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 via-black/25 via-black/15 via-black/9 via-black/5 via-black/3 via-black/1.5 via-black/0.5 to-transparent" />

      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 via-black/35 via-black/20 via-black/10 via-black/7 via-black/4 via-black/2 via-black/1 to-transparent" />
      {/* Tertiary ultra-smooth layer */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 via-black/25 via-black/15 via-black/9 via-black/5 via-black/3 via-black/1.5 via-black/0.5 to-transparent" />

      {/* Animated Grid Background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(120,119,198,0.3),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_24%,rgba(255,255,255,0.05)_25%,rgba(255,255,255,0.05)_26%,transparent_27%,transparent_74%,rgba(255,255,255,0.05)_75%,rgba(255,255,255,0.05)_76%,transparent_77%,transparent)] bg-[length:100px_100px]"></div>
        <div className="absolute inset-0 bg-[linear-gradient(0deg,transparent_24%,rgba(255,255,255,0.05)_25%,rgba(255,255,255,0.05)_26%,transparent_27%,transparent_74%,rgba(255,255,255,0.05)_75%,rgba(255,255,255,0.05)_76%,transparent_77%,transparent)] bg-[length:100px_100px]"></div>
      </div>

      {/* Floating Technology Icons */}
      {techIcons.map((tech, index) => (
        <motion.div
          key={tech.name}
          className="absolute z-10 pointer-events-none"
          style={{
            left: isMobile ? tech.xm : tech.x,
            top: isMobile ? tech.ym : tech.y,
          }}
          initial={{ opacity: 0, scale: 0, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{
            delay: tech.delay,
            duration: 1.2,
            type: "spring",
            stiffness: 100,
          }}
        >
          <motion.div
            variants={floatingVariants}
            animate="animate"
            className="relative"
            style={{ animationDelay: `${tech.delay}s` }}
          >
            {/* Icon Container */}
            <div className="relative">
              {/* Glow Effect */}
              <motion.div
                className="absolute inset-0 rounded-2xl blur-xl"
                style={{
                  background: `linear-gradient(45deg, ${tech.color}40, ${tech.color}20)`,
                  animationDelay: `${tech.delay * 0.5}s`,
                }}
                variants={pulseVariants}
                animate="animate"
              />

              {/* Icon Background */}
              <div
                className={`relative bg-gray-900/95 backdrop-blur-md border border-gray-700/50 rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-300
                   ${isMobile ? "p-4" : "p-5"}
                  `}
              >
                {/* Icon */}
                <div className="flex flex-col items-center space-y-2">
                  <Icon
                    icon={tech.icon}
                    className="text-4xl"
                    style={{ color: tech.color }}
                  />
                  {!isMobile && (
                    <div className="text-xs font-mono text-gray-300 text-center whitespace-nowrap font-medium">
                      {tech.name}
                    </div>
                  )}
                </div>

                {/* Icon inner glow */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-20 pointer-events-none"
                  style={{
                    background: `linear-gradient(135deg, ${tech.color}10, transparent)`,
                  }}
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      ))}

      {/* 3D Rotating Cubes */}
      {cubes.map((cube) => (
        <motion.div
          key={cube.id}
          className="absolute pointer-events-none z-5"
          style={{
            left: `${cube.x}%`,
            top: `${cube.y}%`,
            width: cube.size,
            height: cube.size,
          }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 0.4, scale: 1 }}
          transition={{ delay: cube.delay, duration: 2 }}
        >
          <motion.div
            className="w-full h-full relative"
            variants={cubeVariants}
            animate="animate"
            style={{
              transformStyle: "preserve-3d",
              animationDelay: `${cube.delay}s`,
              animationDuration: `${cube.duration}s`,
            }}
          >
            {/* Cube Faces with enhanced gradients */}
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-cyan-500/20 border border-purple-400/15 backdrop-blur-sm rounded transform rotate-x-0 translate-z-[15px]"></div>
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-400/15 backdrop-blur-sm rounded transform rotate-x-90 translate-z-[15px]"></div>
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-blue-400/15 backdrop-blur-sm rounded transform rotate-x-180 translate-z-[15px]"></div>
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-400/15 backdrop-blur-sm rounded transform rotate-x-270 translate-z-[15px]"></div>
            <div className="absolute inset-0 bg-gradient-to-br from-pink-500/20 to-purple-500/20 border border-pink-400/15 backdrop-blur-sm rounded transform rotate-y-90 translate-z-[15px]"></div>
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border border-cyan-400/15 backdrop-blur-sm rounded transform rotate-y-270 translate-z-[15px]"></div>
          </motion.div>
        </motion.div>
      ))}

      {/* Enhanced Floating Particles */}
      {particles.map((particle) => (
        <motion.div
          key={`particle-${particle.id}`}
          className="absolute rounded-full opacity-30"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: particle.width,
            height: particle.height,
            background: `linear-gradient(45deg, #8B5CF6, #06B6D4)`,
          }}
          animate={{
            y: [-150, 150],
            opacity: [0, 0.6, 0],
            scale: [0.5, 1, 0.5],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            delay: particle.delay,
            ease: "linear",
          }}
        />
      ))}

      {/* Central Content Area */}
      <div className="relative z-20 w-full max-w-6xl">{children}</div>

      {/* Enhanced Ambient Light Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-10 left-10 w-[500px] h-[500px] bg-purple-500/8 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.4, 1],
            opacity: [0.1, 0.25, 0.1],
            x: [0, 50, 0],
            y: [0, 30, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-10 right-10 w-[500px] h-[500px] bg-cyan-500/8 rounded-full blur-3xl"
          animate={{
            scale: [1.4, 1, 1.4],
            opacity: [0.25, 0.1, 0.25],
            x: [0, -50, 0],
            y: [0, -30, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 w-[300px] h-[300px] bg-pink-500/5 rounded-full blur-2xl"
          animate={{
            scale: [1, 1.6, 1],
            opacity: [0.05, 0.15, 0.05],
            rotate: [0, 360],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
        />
      </div>
    </div>
  );
};

export default TechBackground;
