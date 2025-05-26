"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { Icon } from "@iconify/react";

const TeamCard = ({ member, itemVariants }) => {
  const {
    name,
    title,
    image,
    alt,
    colors,
    animationDelays,
    shadowColor,
    linkedin,
    github,
  } = member;

  return (
    <motion.div
      className={`bg-black/30 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 text-center group hover:border-${colors.hover} transition-all duration-300`}
      variants={itemVariants}
      whileHover={{
        scale: 1.02,
        y: -5,
        boxShadow: `0 0 30px ${shadowColor}`,
      }}
    >
      <div className="relative mb-4">
        <motion.div
          className={`w-20 h-20 mx-auto relative rounded-md overflow-hidden border-2 border-gray-600/50 group-hover:border-${colors.border} transition-all duration-300`}
          whileHover={{ scale: 1.1 }}
        >
          <Image
            src={image}
            alt={alt}
            fill
            className="object-cover"
            sizes="80px"
          />
          <div
            className={`absolute inset-0 bg-gradient-to-br from-${colors.border} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
          />
        </motion.div>
      </div>

      <h4 className="font-bold font-mono text-white mb-1">{name}</h4>

      <p className={`text-${colors.primary} font-mono text-sm mb-3`}>{title}</p>

      {/* Spectacular Dots & Social Section */}
      <div className="relative">
        {/* Animated Connection Lines */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <motion.div
            className="w-16 h-px bg-gradient-to-r from-transparent via-gray-600 to-transparent"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
          />
        </div>

        {/* Main Content Container */}
        <div className="flex items-center justify-between px-2">
          {/* LinkedIn Icon */}
          <motion.a
            href={linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full border border-gray-600/30 bg-gray-800/50 backdrop-blur-sm hover:border-blue-500/50 transition-all duration-300 group"
            initial={{ opacity: 0, x: -20, scale: 0.8 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 1.5 }}
            whileHover={{
              scale: 1.1,
              y: -2,
              boxShadow: "0 0 20px rgba(59, 130, 246, 0.4)",
            }}
            whileTap={{ scale: 0.95 }}
          >
            <Icon
              icon="mdi:linkedin"
              className="text-lg text-gray-400 group-hover:text-blue-400 transition-colors duration-300"
            />
          </motion.a>

          {/* Three Dots in Center */}
          <div className="flex justify-center space-x-2 relative z-10">
            {colors.dots.map((dotColor, index) => {
              // Convert Tailwind color to CSS custom property or hex value
              const getColorValue = (tailwindColor) => {
                const colorMap = {
                  "yellow-400": "#facc15",
                  "orange-400": "#fb923c",
                  "red-400": "#f87171",
                  "cyan-400": "#22d3ee",
                  "purple-400": "#c084fc",
                  "pink-400": "#f472b6",
                };
                return colorMap[tailwindColor] || tailwindColor;
              };

              return (
                <motion.div
                  key={index}
                  className="relative"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: index * 0.2 }}
                >
                  {/* Main Dot */}
                  <motion.div
                    className="w-2 h-2 rounded-full relative z-10"
                    style={{ backgroundColor: getColorValue(dotColor) }}
                    animate={{
                      opacity: [0.5, 1, 0.5],
                      scale: [1, 1.2, 1],
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      delay: animationDelays[index],
                    }}
                  />

                  {/* Glowing Ring Effect */}
                  <motion.div
                    className="absolute inset-0 w-2 h-2 rounded-full"
                    style={{
                      backgroundColor: getColorValue(dotColor),
                      filter: "blur(2px)",
                    }}
                    animate={{
                      opacity: [0, 0.6, 0],
                      scale: [1, 2, 1],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: animationDelays[index] + 0.5,
                    }}
                  />
                </motion.div>
              );
            })}
          </div>

          {/* GitHub Icon */}
          <motion.a
            href={github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-full border border-gray-600/30 bg-gray-800/50 backdrop-blur-sm hover:border-gray-400/50 transition-all duration-300 group"
            initial={{ opacity: 0, x: 20, scale: 0.8 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.6, delay: 1.7 }}
            whileHover={{
              scale: 1.1,
              y: -2,
              boxShadow: "0 0 20px rgba(156, 163, 175, 0.4)",
            }}
            whileTap={{ scale: 0.95 }}
          >
            <Icon
              icon="mdi:github"
              className="text-lg text-gray-400 group-hover:text-white transition-colors duration-300"
            />
          </motion.a>
        </div>

        {/* Floating Particles */}
        <motion.div
          className="absolute top-0 left-1/4 w-1 h-1 bg-cyan-400/60 rounded-full"
          animate={{
            y: [-10, -20, -10],
            opacity: [0, 1, 0],
            scale: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: 2,
          }}
        />
        <motion.div
          className="absolute bottom-0 right-1/4 w-1 h-1 bg-purple-400/60 rounded-full"
          animate={{
            y: [10, 20, 10],
            opacity: [0, 1, 0],
            scale: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: 2.5,
          }}
        />
      </div>
    </motion.div>
  );
};

export default TeamCard;
