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
    <div className="flex items-center justify-center p-4 sm:p-6 lg:p-8">
      <motion.div
        className="relative"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {/* Laptop Base */}
        <div className="relative">
          {/* Screen */}
          <div className="bg-gray-900 rounded-t-xl p-1 sm:p-1.5 lg:p-2 shadow-2xl">
            <div className="bg-gray-800 rounded-lg p-1">
              {/* Terminal Header */}
              <div className="flex items-center space-x-1.5 sm:space-x-2 px-2 sm:px-3 lg:px-4 py-1.5 sm:py-2 bg-gray-700 rounded-t-lg">
                <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-red-500"></div>
                <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-yellow-500"></div>
                <div className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-green-500"></div>
                <span className="ml-2 sm:ml-3 lg:ml-4 text-gray-400 text-xs sm:text-sm font-mono truncate">
                  {terminalTitle}
                </span>
              </div>

              {/* Code Display */}
              <div className="bg-gray-900 p-3 sm:p-4 lg:p-6 rounded-b-lg h-64 sm:h-80 lg:h-96 w-full sm:w-[480px] lg:w-[600px] overflow-hidden relative">
                {/* Loading Animation */}
                <motion.div
                  className="absolute inset-0 flex items-center justify-center"
                  variants={loadingVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                >
                  <motion.div
                    className="text-cyan-400 font-mono text-lg sm:text-xl"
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
                  className="font-mono text-xs sm:text-sm"
                >
                  {codeLines.map((line, index) => (
                    <motion.div
                      key={index}
                      variants={lineVariants}
                      custom={index}
                      initial="hidden"
                      animate="visible"
                      transition={{ delay: line.delay }}
                      className="min-h-[20px] sm:min-h-[24px]"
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
                  className="absolute bottom-2 right-2 sm:bottom-3 sm:right-3 lg:bottom-4 lg:right-4 cursor-pointer"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 11, duration: 0.5 }}
                >
                  <motion.button
                    className="bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500 text-white px-2 py-1 sm:px-3 sm:py-1.5 lg:px-4 lg:py-2 rounded-lg font-mono text-xs border border-cyan-400/30 shadow-lg hover:shadow-cyan-400/20 transition-all duration-300 backdrop-blur-sm"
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
                    <span className="flex items-center gap-1 sm:gap-2">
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
          <div className="bg-gray-800 h-3 sm:h-3.5 lg:h-4 rounded-b-xl relative">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 sm:w-14 lg:w-16 h-0.5 sm:h-0.5 lg:h-1 bg-gray-600 rounded-full"></div>
          </div>

          {/* Bottom Part */}
          <div className="bg-gray-700 h-1.5 sm:h-2 w-full sm:w-[510px] lg:w-[635px] -mx-0 sm:-mx-2.5 lg:-mx-2.5 rounded-b-lg transform perspective-1000 rotateX-20"></div>
        </div>

        {/* Reflection */}
        <div className="absolute -bottom-8 sm:-bottom-10 lg:-bottom-12 left-0 right-0 h-8 sm:h-10 lg:h-12 bg-gradient-to-b from-gray-700/20 to-transparent blur-xl"></div>
      </motion.div>
    </div>
  );
};

export default Hero;
