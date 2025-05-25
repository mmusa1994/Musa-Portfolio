import React from "react";
import { motion } from "framer-motion";

const Card = ({
  title,
  description,
  image,
  icon,
  delay = 0,
  className = "",
  onClick = null,
  children,
}) => {
  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 50,
      scale: 0.9,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.6,
        delay: delay,
        ease: "easeOut",
      },
    },
  };

  const hoverVariants = {
    hover: {
      y: -8,
      scale: 1.02,
      transition: {
        duration: 0.3,
        ease: "easeInOut",
      },
    },
  };

  const borderGlowVariants = {
    animate: {
      opacity: [0.3, 0.8, 0.3],
      scale: [1, 1.02, 1],
      transition: {
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut",
      },
    },
  };

  return (
    <motion.div
      className={`relative group cursor-pointer ${className}`}
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover="hover"
      onClick={onClick}
    >
      {/* Animated Border Glow */}
      <motion.div
        className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 via-slate-600 to-purple-600 rounded-2xl blur-sm opacity-30"
        variants={borderGlowVariants}
        animate="animate"
      />

      {/* Main Card */}
      <motion.div
        className="relative bg-black/40 backdrop-blur-md border border-slate-700/50 rounded-2xl overflow-hidden shadow-2xl"
        variants={hoverVariants}
      >
        {/* Inner Glow Effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/10 via-transparent to-slate-900/10 pointer-events-none" />

        {/* Image Section */}
        {image && (
          <div className="relative h-52 overflow-hidden">
            <motion.img
              src={image}
              alt={title}
              className="w-full h-full object-cover"
              whileHover={{ scale: 1.1 }}
              transition={{ duration: 0.4 }}
            />

            {/* Image Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

            {/* Icon Overlay */}
            {icon && (
              <motion.div
                className="absolute bottom-3 right-3 z-20"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: delay + 0.6, duration: 0.4 }}
                whileHover={{ scale: 1.1 }}
              >
                <div className="relative">
                  {/* White background circle */}
                  <div className="w-10 h-10 bg-white rounded-md shadow-lg flex items-center justify-center border-2 border-white/90">
                    <img
                      src={icon}
                      alt={`${title} icon`}
                      className="w-8 h-8 object-contain rounded-md"
                    />
                  </div>

                  {/* Subtle shadow */}
                  <div className="absolute inset-0 bg-black/10 rounded-full blur-sm -z-10" />
                </div>
              </motion.div>
            )}

            {/* Floating Particles over Image */}
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 bg-purple-400 rounded-full opacity-60"
                style={{
                  left: `${20 + i * 15}%`,
                  top: `${30 + i * 10}%`,
                }}
                animate={{
                  y: [-10, 10, -10],
                  opacity: [0.3, 0.8, 0.3],
                }}
                transition={{
                  duration: 2 + i * 0.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.2,
                }}
              />
            ))}
          </div>
        )}

        {/* Content Section */}
        <div className="p-6 flex flex-col h-full">
          {/* Title */}
          {title && (
            <motion.h3
              className="text-xl font-bold text-white font-mono relative mb-4"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: delay + 0.2, duration: 0.5 }}
            >
              <span className="relative z-10">{title}</span>

              {/* Title Underline Effect */}
              <motion.div
                className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-cyan-400 to-purple-500"
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ delay: delay + 0.4, duration: 0.8 }}
              />
            </motion.h3>
          )}

          {/* Description */}
          {description && (
            <motion.p
              className="text-gray-300 text-sm leading-relaxed font-mono mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: delay + 0.3, duration: 0.5 }}
            >
              {description}
            </motion.p>
          )}

          {/* Custom Children Content */}
          {children && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: delay + 0.4, duration: 0.5 }}
              className="flex-1 flex flex-col"
            >
              {children}
            </motion.div>
          )}
        </div>

        {/* Hover Glow Effect */}
        <motion.div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-transparent to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none rounded-2xl" />

        {/* Corner Accent */}
        <div className="absolute top-4 right-4">
          <motion.div
            className="w-2 h-2 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full"
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </div>
      </motion.div>
    </motion.div>
  );
};

export default Card;
