import React, { useState, useRef, useEffect } from "react";
import { motion, useInView, useMotionValue, useTransform } from "framer-motion";
import { Icon } from "@iconify/react";
import Image from "next/image";
import Card from "./Card";

const Services = ({ data }) => {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { threshold: 0.1 });
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Use data from props or fallback to default
  const services = data?.list || [];
  const stats = data?.stats || [];
  const title = data?.title || "Services";
  const subtitle =
    data?.subtitle ||
    "Transforming ideas into powerful digital solutions with cutting-edge technology";

  const handleMouseMove = (event) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (rect) {
      mouseX.set(event.clientX - rect.left);
      mouseY.set(event.clientY - rect.top);
    }
  };

  const cursorX = useTransform(mouseX, (value) => value);
  const cursorY = useTransform(mouseY, (value) => value);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const titleVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <section
      id="services"
      ref={sectionRef}
      className="min-h-screen py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
      onMouseMove={handleMouseMove}
    >
      {/* Enhanced Background Gradients */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 via-black/25 via-black/15 via-black/9 via-black/5 via-black/3 via-black/1.5 via-black/0.5 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 via-black/25 via-black/15 via-black/9 via-black/5 via-black/3 via-black/1.5 via-black/0.5 to-transparent" />

      {/* Animated Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Responsive Grid */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_24%,rgba(255,255,255,0.05)_25%,rgba(255,255,255,0.05)_26%,transparent_27%,transparent_74%,rgba(255,255,255,0.05)_75%,rgba(255,255,255,0.05)_76%,transparent_77%,transparent)] bg-[length:30px_30px] sm:bg-[length:50px_50px]"></div>
          <div className="absolute inset-0 bg-[linear-gradient(0deg,transparent_24%,rgba(255,255,255,0.05)_25%,rgba(255,255,255,0.05)_26%,transparent_27%,transparent_74%,rgba(255,255,255,0.05)_75%,rgba(255,255,255,0.05)_76%,transparent_77%,transparent)] bg-[length:30px_30px] sm:bg-[length:50px_50px]"></div>
        </div>

        {/* Mouse Follower Gradient - Responsive */}
        <motion.div
          className="absolute w-48 h-48 sm:w-72 sm:h-72 lg:w-96 lg:h-96 rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, rgba(6,182,212,0.1) 0%, transparent 70%)",
            x: cursorX,
            y: cursorY,
            translateX: "-50%",
            translateY: "-50%",
          }}
        />
      </div>

      <div className="container mx-auto max-w-7xl relative z-10">
        {/* Section Header - Responsive */}
        <motion.div
          className="text-center mb-12 sm:mb-16 lg:mb-20"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.div className="inline-block" variants={titleVariants}>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold font-mono mb-4 sm:mb-6">
              <span className="bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                {title}
              </span>
            </h2>
            <div className="h-1 w-20 sm:w-24 lg:w-32 mx-auto bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full"></div>
          </motion.div>

          <motion.p
            className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-300 mt-4 sm:mt-6 max-w-2xl lg:max-w-3xl mx-auto font-mono px-4"
            variants={titleVariants}
          >
            {subtitle}
          </motion.p>
        </motion.div>

        {/* Services Grid - Responsive */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 sm:gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              className="group"
              onHoverStart={() => setHoveredIndex(index)}
              onHoverEnd={() => setHoveredIndex(null)}
            >
              <motion.div
                className="flex flex-col justify-between bg-black/40 backdrop-blur-md border border-gray-700/50 rounded-2xl sm:rounded-3xl p-4 sm:p-6 h-full transition-all duration-500 group-hover:border-gray-600/70 group-hover:bg-black/60"
                style={{
                  boxShadow:
                    hoveredIndex === index
                      ? `0 0 40px ${service.color}20`
                      : "none",
                }}
                whileHover={{ y: -5, scale: 1.01 }}
                transition={{ duration: 0.3 }}
              >
                {/* Service Image with Overlay Title - Responsive */}
                <div className="relative mb-4 sm:mb-6 overflow-hidden rounded-xl sm:rounded-2xl group">
                  <motion.div
                    className="w-full h-36 sm:h-40 lg:h-48 relative"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.5 }}
                  >
                    {/* Next.js Optimized Image */}
                    {service.image ? (
                      <Image
                        src={service.image}
                        alt={service.title}
                        fill
                        className="object-cover object-center"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                        priority={index < 2}
                        placeholder="blur"
                        blurDataURL={`data:image/svg+xml;base64,${Buffer.from(
                          `<svg width="100" height="100" xmlns="http://www.w3.org/2000/svg">
                            <rect width="100%" height="100%" fill="${service.color}20"/>
                          </svg>`
                        ).toString("base64")}`}
                      />
                    ) : (
                      <div
                        className="absolute inset-0 flex items-center justify-center"
                        style={{
                          background: `linear-gradient(135deg, ${service.color}40, ${service.color}20)`,
                        }}
                      >
                        <Icon
                          icon={service.icon}
                          className="text-6xl"
                          style={{ color: service.color }}
                        />
                      </div>
                    )}

                    {/* Gradient Overlay */}
                    <div
                      className="absolute inset-0 bg-gradient-to-br opacity-70"
                      style={{
                        background: `linear-gradient(135deg, ${service.color}30, ${service.color}15, transparent 70%)`,
                      }}
                    />

                    {/* Dark Overlay for Text Readability */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

                    {/* Animated Background Pattern */}
                    <motion.div
                      className="absolute inset-0"
                      style={{
                        background: `radial-gradient(circle at 50% 50%, ${service.color}08 0%, transparent 70%)`,
                      }}
                      animate={{
                        scale: [1, 1.1, 1],
                        opacity: [0.5, 0.8, 0.5],
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />

                    {/* Icon in top-right corner - Responsive */}
                    <motion.div
                      className="absolute top-2 right-2 sm:top-4 sm:right-4 w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 rounded-lg sm:rounded-xl flex items-center justify-center text-lg sm:text-xl lg:text-2xl z-10"
                      style={{
                        background: `linear-gradient(135deg, ${service.color}40, ${service.color}20)`,
                        border: `1px solid ${service.color}50`,
                        backdropFilter: "blur(10px)",
                      }}
                      animate={{
                        rotate: hoveredIndex === index ? [0, 10, -10, 0] : 0,
                        scale: hoveredIndex === index ? 1.1 : 1,
                      }}
                      transition={{ duration: 0.5 }}
                    >
                      <Icon
                        icon={service.icon}
                        className="text-lg sm:text-xl lg:text-2xl"
                        style={{ color: service.color }}
                      />
                    </motion.div>

                    {/* Title Overlay - Responsive */}
                    <motion.div
                      className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 lg:p-6 z-10"
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: service.delay + 0.2 }}
                    >
                      <motion.h3
                        className="text-lg sm:text-xl lg:text-2xl font-bold font-mono text-white mb-1 sm:mb-2"
                        style={{
                          textShadow: `0 0 20px ${service.color}80, 2px 2px 8px rgba(0,0,0,0.9)`,
                        }}
                        animate={{
                          textShadow:
                            hoveredIndex === index
                              ? `0 0 30px ${service.color}, 2px 2px 8px rgba(0,0,0,0.9)`
                              : `0 0 20px ${service.color}80, 2px 2px 8px rgba(0,0,0,0.9)`,
                        }}
                      >
                        {service.title}
                      </motion.h3>

                      {/* Animated underline */}
                      <motion.div
                        className="h-1 rounded-full"
                        style={{
                          background: `linear-gradient(90deg, ${service.color}, transparent)`,
                        }}
                        initial={{ width: 0 }}
                        animate={{
                          width: hoveredIndex === index ? "100%" : "60%",
                        }}
                        transition={{ duration: 0.3 }}
                      />
                    </motion.div>

                    {/* Hover Glow Effect */}
                    <motion.div
                      className="absolute inset-0 rounded-2xl pointer-events-none"
                      style={{
                        background: `linear-gradient(135deg, ${service.color}15, transparent)`,
                        opacity: hoveredIndex === index ? 1 : 0,
                      }}
                      transition={{ duration: 0.3 }}
                    />
                  </motion.div>
                </div>

                {/* Service Description - Responsive */}
                <motion.div
                  className="space-y-3 sm:space-y-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: service.delay + 0.3 }}
                >
                  <p className="text-gray-300 font-mono text-xs sm:text-sm leading-relaxed">
                    {service.description}
                  </p>
                </motion.div>

                {/* Technologies - Responsive */}
                <motion.div
                  className="mt-4 sm:mt-6"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: service.delay + 0.4 }}
                >
                  <h4 className="text-xs sm:text-sm font-mono text-gray-400 mb-2 sm:mb-3">
                    Technologies:
                  </h4>
                  <div className="flex flex-wrap gap-1.5 sm:gap-2">
                    {service.technologies.slice(0, 4).map((tech, techIndex) => (
                      <motion.span
                        key={tech}
                        className="px-1.5 py-0.5 sm:px-2 sm:py-1 text-xs font-mono rounded border"
                        style={{
                          borderColor: `${service.color}40`,
                          backgroundColor: `${service.color}10`,
                          color: service.color,
                        }}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{
                          delay: service.delay + 0.5 + 0.1 * techIndex,
                        }}
                        whileHover={{ scale: 1.05, y: -2 }}
                      >
                        {tech}
                      </motion.span>
                    ))}
                    {service.technologies.length > 4 && (
                      <motion.span
                        className="px-1.5 py-0.5 sm:px-2 sm:py-1 text-xs font-mono rounded border border-gray-600/50 bg-gray-800/50 text-gray-400"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: service.delay + 0.9 }}
                      >
                        +{service.technologies.length - 4} more
                      </motion.span>
                    )}
                  </div>
                </motion.div>

                {/* Key Features - Responsive */}
                <motion.div
                  className="mt-4 sm:mt-6"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: service.delay + 0.6 }}
                >
                  <h4 className="text-xs sm:text-sm font-mono text-gray-400 mb-2 sm:mb-3">
                    Key Features:
                  </h4>
                  <ul className="space-y-1.5 sm:space-y-2">
                    {service.features
                      .slice(0, 3)
                      .map((feature, featureIndex) => (
                        <motion.li
                          key={feature}
                          className="flex items-center text-xs sm:text-sm font-mono text-gray-300"
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{
                            delay: service.delay + 0.7 + 0.1 * featureIndex,
                          }}
                        >
                          <motion.span
                            className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full mr-2 sm:mr-3 flex-shrink-0"
                            style={{ backgroundColor: service.color }}
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{
                              duration: 2,
                              repeat: Infinity,
                              delay: featureIndex * 0.2,
                            }}
                          />
                          {feature}
                        </motion.li>
                      ))}
                  </ul>
                </motion.div>

                {/* Action Button - Responsive */}
                <motion.button
                  className="w-full mt-6 sm:mt-8 py-2 sm:py-3 rounded-lg sm:rounded-xl font-mono text-xs sm:text-sm border transition-all duration-300"
                  style={{
                    borderColor: `${service.color}40`,
                    backgroundColor:
                      hoveredIndex === index
                        ? `${service.color}20`
                        : "transparent",
                    color: service.color,
                  }}
                  whileHover={{
                    scale: 1.02,
                    boxShadow: `0 0 20px ${service.color}40`,
                  }}
                  whileTap={{ scale: 0.98 }}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: service.delay + 1 }}
                >
                  <span className="flex items-center justify-center gap-1 sm:gap-2">
                    Learn More
                    <motion.span
                      animate={{ x: hoveredIndex === index ? 5 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      →
                    </motion.span>
                  </span>
                </motion.button>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats Section - Responsive */}
        <motion.div
          className="mt-16 sm:mt-20 lg:mt-24 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 lg:gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              className="text-center p-4 sm:p-6 bg-black/20 backdrop-blur-sm rounded-xl sm:rounded-2xl border border-gray-700/50"
              variants={titleVariants}
              whileHover={{ scale: 1.02, y: -3 }}
            >
              <div className="text-2xl sm:text-3xl mb-2">
                <Icon
                  icon={stat.icon}
                  className="text-2xl sm:text-3xl mx-auto"
                  style={{
                    color:
                      index % 3 === 0
                        ? "#00D4FF"
                        : index % 3 === 1
                        ? "#8B5CF6"
                        : "#EC4899",
                  }}
                />
              </div>
              <div className="text-2xl sm:text-3xl lg:text-4xl font-bold font-mono bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm text-gray-400 font-mono mt-1">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
