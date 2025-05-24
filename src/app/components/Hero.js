import React from "react";
import { motion } from "framer-motion";

const Hero = ({ data }) => {
  // Use data from props or fallback to default
  const codeLines = data?.codeLines;

  const terminalTitle = data?.terminalTitle || "basic-info.js";
  const ctaButton = data?.ctaButton || { text: "Learn More", action: "#about" };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.5,
        staggerChildren: 0.1,
      },
    },
  };

  const lineVariants = {
    hidden: {
      opacity: 0,
      x: -20,
      filter: "blur(10px)",
    },
    visible: {
      opacity: 1,
      x: 0,
      filter: "blur(0px)",
      transition: {
        duration: 0.8,
        ease: "easeOut",
      },
    },
  };

  const loadingVariants = {
    initial: { opacity: 0, y: 20 },
    animate: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, delay: 1 },
    },
    exit: {
      opacity: 0,
      y: -20,
      transition: { duration: 0.5, delay: 2.5 },
    },
  };

  return (
    <div className="flex items-center justify-center p-8">
      <motion.div
        className="relative"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {/* Laptop Base */}
        <div className="relative">
          {/* Screen */}
          <div className="bg-gray-900 rounded-t-xl p-2 shadow-2xl">
            <div className="bg-gray-800 rounded-lg p-1">
              {/* Terminal Header */}
              <div className="flex items-center space-x-2 px-4 py-2 bg-gray-700 rounded-t-lg">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <span className="ml-4 text-gray-400 text-sm font-mono">
                  {terminalTitle}
                </span>
              </div>

              {/* Code Display */}
              <div className="bg-gray-900 p-6 rounded-b-lg h-96 w-[600px] overflow-hidden relative">
                {/* Loading Animation */}
                <motion.div
                  className="absolute inset-0 flex items-center justify-center"
                  variants={loadingVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                >
                  <motion.div
                    className="text-cyan-400 font-mono text-xl"
                    animate={{
                      opacity: [0, 1, 1, 0],
                    }}
                    transition={{
                      duration: 3,
                      times: [0, 0.2, 0.8, 1],
                      delay: 1.5,
                    }}
                  >
                    Loading
                    <motion.span
                      animate={{ opacity: [0, 1, 0] }}
                      transition={{
                        duration: 1.5,
                        repeat: 2,
                        repeatType: "loop",
                        delay: 1.2,
                      }}
                    >
                      .
                    </motion.span>
                    <motion.span
                      animate={{ opacity: [0, 1, 0] }}
                      transition={{
                        duration: 1.5,
                        repeat: 2,
                        repeatType: "loop",
                        delay: 1.4,
                      }}
                    >
                      .
                    </motion.span>
                    <motion.span
                      animate={{ opacity: [0, 1, 0] }}
                      transition={{
                        duration: 1.5,
                        repeat: 2,
                        repeatType: "loop",
                        delay: 1.6,
                      }}
                    >
                      .
                    </motion.span>
                  </motion.div>
                </motion.div>

                {/* Main Content */}
                <motion.div
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                  className="font-mono text-sm"
                >
                  {codeLines.map((line, index) => (
                    <motion.div
                      key={index}
                      variants={lineVariants}
                      custom={index}
                      initial="hidden"
                      animate="visible"
                      transition={{ delay: line.delay }}
                      className="min-h-[24px]"
                    >
                      <motion.span
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: line.delay + 0.2, duration: 0.3 }}
                        className={`${
                          line.text.startsWith("//")
                            ? "text-green-400 italic"
                            : line.text.includes("const")
                            ? "text-purple-400"
                            : line.text.includes("return")
                            ? "text-pink-400"
                            : line.text.includes("(")
                            ? "text-blue-400"
                            : "text-cyan-300"
                        }`}
                      >
                        {line.text.split("").map((char, charIndex) => (
                          <motion.span
                            key={charIndex}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{
                              delay: line.delay + charIndex * 0.03,
                              duration: 0.1,
                            }}
                          >
                            {char}
                          </motion.span>
                        ))}
                      </motion.span>
                    </motion.div>
                  ))}
                </motion.div>

                {/* Glow effect */}
                <motion.div
                  className="absolute inset-0 pointer-events-none"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.5 }}
                  transition={{ delay: 7, duration: 2 }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-purple-500/20 via-transparent to-transparent blur-xl"></div>
                </motion.div>

                {/* Learn More Button */}
                <motion.div
                  className="absolute bottom-4 right-4"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 11, duration: 0.5 }}
                >
                  <motion.button
                    className="bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500 text-white px-4 py-2 rounded-lg font-mono text-xs border border-cyan-400/30 shadow-lg hover:shadow-cyan-400/20 transition-all duration-300 backdrop-blur-sm"
                    whileHover={{
                      scale: 1.05,
                      boxShadow: "0 0 20px rgba(6, 182, 212, 0.4)",
                    }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      if (ctaButton.action.startsWith("#")) {
                        document
                          .querySelector(ctaButton.action)
                          ?.scrollIntoView({ behavior: "smooth" });
                      } else {
                        window.open(ctaButton.action, "_blank");
                      }
                    }}
                  >
                    <span className="flex items-center gap-2">
                      <span className="text-cyan-300">$</span>
                      {ctaButton.text}
                      <motion.span
                        animate={{ x: [0, 3, 0] }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                        className="text-cyan-300"
                      >
                        →
                      </motion.span>
                    </span>
                  </motion.button>
                </motion.div>
              </div>
            </div>
          </div>

          {/* Laptop Base */}
          <div className="bg-gray-800 h-4 rounded-b-xl relative">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-1 bg-gray-600 rounded-full"></div>
          </div>

          {/* Bottom Part */}
          <div className="bg-gray-700 h-2 w-[650px] -mx-6 rounded-b-lg transform perspective-1000 rotateX-20"></div>
        </div>

        {/* Reflection */}
        <div className="absolute -bottom-12 left-0 right-0 h-12 bg-gradient-to-b from-gray-700/20 to-transparent blur-xl"></div>
      </motion.div>
    </div>
  );
};

export default Hero;
