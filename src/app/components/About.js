import React, { useRef, useState } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import { Icon } from "@iconify/react";
import Image from "next/image";

const About = ({ data }) => {
  const sectionRef = useRef(null);
  const [activeSkill, setActiveSkill] = useState(null);
  const [expandedExperiences, setExpandedExperiences] = useState(new Set([0])); // Only first (most recent) expanded
  const isInView = useInView(sectionRef, { threshold: 0.1 });
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Use data from props or fallback to default
  const skills = data?.skills || [];
  const experiences = data?.experience || [];
  const personalInfo = data?.personalInfo || {};
  const title = data?.title || "About";

  const toggleExperience = (index) => {
    const newExpanded = new Set(expandedExperiences);
    if (newExpanded.has(index)) {
      newExpanded.delete(index);
    } else {
      newExpanded.add(index);
    }
    setExpandedExperiences(newExpanded);
  };

  const handleMouseMove = (event) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (rect) {
      mouseX.set(event.clientX - rect.left);
      mouseY.set(event.clientY - rect.top);
    }
  };

  const rotateX = useTransform(mouseY, [0, 800], [5, -5]);
  const rotateY = useTransform(mouseX, [0, 1200], [-5, 5]);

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

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      className="min-h-screen pb-10 pt-20 px-4 relative overflow-hidden"
      onMouseMove={handleMouseMove}
    >
      {/* 3D Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Floating Geometric Shapes */}
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute opacity-10"
            style={{
              left: `${20 + i * 15}%`,
              top: `${15 + i * 12}%`,
            }}
            animate={{
              rotate: [0, 360],
              scale: [1, 1.2, 1],
              opacity: [0.05, 0.15, 0.05],
            }}
            transition={{
              duration: 8 + i * 2,
              repeat: Infinity,
              ease: "linear",
              delay: i * 0.5,
            }}
          >
            <div
              className="w-16 h-16 border-2 border-cyan-400"
              style={{
                clipPath:
                  i % 3 === 0
                    ? "polygon(50% 0%, 0% 100%, 100% 100%)"
                    : i % 3 === 1
                    ? "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)"
                    : "polygon(20% 0%, 80% 0%, 100% 20%, 100% 80%, 80% 100%, 20% 100%, 0% 80%, 0% 20%)",
              }}
            />
          </motion.div>
        ))}

        {/* Neural Network Pattern */}
        <svg
          className="absolute inset-0 w-full h-full opacity-5"
          viewBox="0 0 1200 800"
        >
          {[...Array(12)].map((_, i) => (
            <motion.circle
              key={i}
              cx={100 + i * 100}
              cy={200 + Math.sin(i) * 100}
              r="2"
              fill="#8B5CF6"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0] }}
              transition={{
                duration: 3,
                repeat: Infinity,
                delay: i * 0.2,
              }}
            />
          ))}
          {[...Array(11)].map((_, i) => (
            <motion.line
              key={i}
              x1={100 + i * 100}
              y1={200 + Math.sin(i) * 100}
              x2={200 + i * 100}
              y2={200 + Math.sin(i + 1) * 100}
              stroke="#8B5CF6"
              strokeWidth="1"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatType: "reverse",
                delay: i * 0.1,
              }}
            />
          ))}
        </svg>
      </div>

      <div className="container mx-auto max-w-7xl relative z-10 px-4 sm:px-6 lg:px-8">
        {/* Section Header - Responsive */}
        <motion.div
          className="text-center mb-12 sm:mb-16 lg:mb-20"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.h2
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold font-mono mb-4 sm:mb-6"
            variants={itemVariants}
          >
            <span className="bg-gradient-to-r from-green-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
              {title}
            </span>
          </motion.h2>

          <motion.div
            className="h-1 w-20 sm:w-24 lg:w-32 mx-auto bg-gradient-to-r from-green-400 to-purple-600 rounded-full"
            variants={itemVariants}
          />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-start">
          {/* Personal Info Section - Responsive */}
          <motion.div
            className="space-y-6 sm:space-y-8"
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            {/* Profile Card - Responsive */}
            <motion.div
              className="bg-black/40 backdrop-blur-md border border-gray-700/50 rounded-2xl sm:rounded-3xl p-6 sm:p-8 relative overflow-hidden"
              variants={itemVariants}
              style={{
                rotateX: rotateX,
                rotateY: rotateY,
                transformStyle: "preserve-3d",
              }}
            >
              {/* Floating Avatar - Responsive */}
              <div className="relative mb-4 sm:mb-6">
                <motion.div
                  className="w-48 h-48 sm:w-56 sm:h-56 lg:w-64 lg:h-64 mx-auto relative"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Profile Image with Enhanced Shadows */}
                  <div className="w-full h-full relative">
                    {personalInfo.image &&
                      !personalInfo.image.startsWith("mdi:") && (
                        <>
                          {/* Main Image Container with Next.js Image */}
                          <motion.div
                            className="relative w-full h-full rounded-md overflow-hidden border border-gray-700/50 shadow-[0_0_15px_rgba(0,212,255,0.3)]"
                            transition={{ duration: 0.3 }}
                          >
                            <Image
                              src={personalInfo.image}
                              alt={personalInfo.name || "Muhamed Musa"}
                              fill
                              className="object-cover"
                              sizes="256px"
                              priority
                              quality={95}
                            />

                            {/* Rim Light Effect */}
                            <div className="absolute inset-0 rounded-md bg-gradient-to-br from-transparent via-transparent to-cyan-400/20" />
                          </motion.div>
                        </>
                      )}
                  </div>
                </motion.div>
              </div>

              <motion.h3
                className="text-xl sm:text-2xl font-bold font-mono text-center mb-2 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent"
                variants={itemVariants}
              >
                {personalInfo.name}
              </motion.h3>

              <motion.p
                className="text-gray-400 font-mono text-center mb-4 sm:mb-6 text-sm sm:text-base"
                variants={itemVariants}
              >
                {personalInfo.title || "Full-Stack Developer & Cloud Architect"}
              </motion.p>

              <motion.div
                className="space-y-3 sm:space-y-4 text-gray-300 font-mono text-xs sm:text-sm leading-relaxed"
                variants={itemVariants}
              >
                {personalInfo.description?.map((desc, index) => (
                  <p key={index}>
                    <Icon icon="mdi:rocket-launch" className="inline mr-2" />
                    {desc}
                  </p>
                )) || (
                  <>
                    <p>
                      <Icon icon="mdi:rocket-launch" className="inline mr-2" />
                      Passionate developer with 7+ years of experience building
                      scalable web applications and cloud solutions.
                    </p>
                    <p>
                      <Icon icon="mdi:lightbulb" className="inline mr-2" />I
                      love turning complex problems into simple, beautiful
                      solutions that users enjoy and businesses rely on.
                    </p>
                    <p>
                      <Icon icon="mdi:star" className="inline mr-2" />
                      Constantly learning and exploring new technologies to stay
                      at the cutting edge of development.
                    </p>
                  </>
                )}
              </motion.div>

              {/* Stats - Responsive */}
              <motion.div
                className="grid grid-cols-3 gap-2 sm:gap-4 mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-gray-700/50"
                variants={itemVariants}
              >
                {personalInfo.stats?.map((stat, index) => (
                  <div key={stat.label} className="text-center">
                    <div className="text-lg sm:text-xl lg:text-2xl font-bold font-mono bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                      {stat.value}
                    </div>
                    <div className="text-xs text-gray-400 font-mono">
                      {stat.label}
                    </div>
                  </div>
                )) || []}
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Skills Section - Responsive */}
          <motion.div
            className="space-y-6 sm:space-y-8"
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            <motion.h3
              className="text-xl sm:text-2xl font-bold font-mono text-cyan-400 mb-6 sm:mb-8"
              variants={itemVariants}
            >
              Technical Skills
            </motion.h3>

            <div className="space-y-4 sm:space-y-6">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  className="relative"
                  variants={itemVariants}
                  onHoverStart={() => setActiveSkill(skill.name)}
                  onHoverEnd={() => setActiveSkill(null)}
                >
                  <div className="flex items-center justify-between mb-2 sm:mb-3">
                    <span className="flex items-center gap-2 sm:gap-3 font-mono text-white text-sm sm:text-base">
                      <Icon
                        icon={skill.icon}
                        className="text-lg sm:text-xl lg:text-2xl"
                      />
                      {skill.name}
                    </span>
                    <span
                      className="font-mono text-xs sm:text-sm"
                      style={{ color: skill.color }}
                    >
                      {skill.level}%
                    </span>
                  </div>

                  {/* Skill Bar - Responsive */}
                  <div className="relative h-2 sm:h-3 bg-gray-800 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{
                        background: `linear-gradient(90deg, ${skill.color}, ${skill.color}80)`,
                      }}
                      initial={{ width: 0 }}
                      animate={isInView ? { width: `${skill.level}%` } : {}}
                      transition={{
                        duration: 1.5,
                        delay: index * 0.1,
                        ease: "easeOut",
                      }}
                    />

                    {/* Glowing Effect */}
                    <motion.div
                      className="absolute inset-0 rounded-full opacity-50"
                      style={{
                        background: `linear-gradient(90deg, transparent, ${skill.color}40, transparent)`,
                        width: `${skill.level}%`,
                      }}
                      animate={{
                        x: ["-100%", "100%"],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "linear",
                        delay: index * 0.2,
                      }}
                    />
                  </div>

                  {/* Technologies Popup - Responsive */}
                  {activeSkill === skill.name && (
                    <motion.div
                      className="absolute top-full left-0 right-0 sm:right-auto mt-2 p-3 sm:p-4 bg-black/90 backdrop-blur-md border rounded-xl z-10 max-w-xs sm:max-w-sm"
                      style={{ borderColor: skill.color + "50" }}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                    >
                      <div className="flex flex-wrap gap-1.5 sm:gap-2">
                        {skill.technologies.map((tech, techIndex) => (
                          <span
                            key={tech}
                            className="px-1.5 py-0.5 sm:px-2 sm:py-1 text-xs font-mono rounded border"
                            style={{
                              borderColor: skill.color + "40",
                              backgroundColor: skill.color + "10",
                              color: skill.color,
                            }}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              ))}
            </div>

            {/* Download CV Button - Responsive */}
            <motion.div className="pt-6 sm:pt-8" variants={itemVariants}>
              <motion.a
                href="/Muhamed_Musa_-_Software_Engineer (1).pdf"
                download="Muhamed_Musa_CV.pdf"
                className="block w-full py-3 sm:py-4 bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500 text-white font-mono rounded-xl sm:rounded-2xl border border-cyan-500/30 transition-all duration-300 text-sm sm:text-base text-center cursor-pointer"
                whileHover={{
                  scale: 1.02,
                  boxShadow: "0 0 30px rgba(6, 182, 212, 0.3)",
                }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="flex items-center justify-center gap-1.5 sm:gap-2">
                  <Icon
                    icon="mdi:file-document"
                    className="text-base sm:text-lg"
                  />
                  Download CV
                  <motion.span
                    animate={{ y: [0, -3, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <Icon
                      icon="mdi:download"
                      className="text-base sm:text-lg"
                    />
                  </motion.span>
                </span>
              </motion.a>
            </motion.div>
          </motion.div>
        </div>

        {/* Experience Timeline */}
        <motion.div className="mt-20 space-y-6" variants={itemVariants}>
          <h3 className="text-2xl font-bold font-mono text-cyan-400 mb-8">
            Professional Experience
          </h3>

          <div className="space-y-4">
            {experiences.map((exp, index) => {
              const isExpanded = expandedExperiences.has(index);
              const isFirst = index === 0;

              return (
                <motion.div
                  key={exp.title + exp.company}
                  className="relative pl-8"
                  initial={{ opacity: 0, x: -50 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.5 + index * 0.1, duration: 0.6 }}
                >
                  {/* Timeline Line */}
                  <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-400 to-purple-500" />

                  {/* Timeline Dot */}
                  <motion.div
                    className="absolute left-0 top-6 w-4 h-4 rounded-full border-2 transform -translate-x-1/2 cursor-pointer z-10"
                    style={{
                      borderColor: exp.color,
                      backgroundColor: exp.color + "40",
                    }}
                    animate={{
                      scale: isExpanded ? [1, 1.3, 1] : [1, 1.1, 1],
                      boxShadow: [
                        `0 0 0 0 ${exp.color}40`,
                        `0 0 0 ${isExpanded ? 8 : 4}px ${exp.color}10`,
                        `0 0 0 0 ${exp.color}40`,
                      ],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: index * 0.3,
                    }}
                    onClick={() => toggleExperience(index)}
                    whileHover={{ scale: 1.2 }}
                    whileTap={{ scale: 0.9 }}
                  />

                  {/* Experience Card */}
                  <motion.div
                    className="bg-black/20 backdrop-blur-sm border border-gray-700/50 rounded-xl overflow-hidden cursor-pointer"
                    style={{
                      borderColor: isExpanded ? `${exp.color}50` : undefined,
                      boxShadow: isExpanded
                        ? `0 0 20px ${exp.color}20`
                        : undefined,
                    }}
                    whileHover={{
                      borderColor: `${exp.color}60`,
                      boxShadow: `0 0 25px ${exp.color}25`,
                    }}
                    onClick={() => toggleExperience(index)}
                  >
                    {/* Header - Always Visible */}
                    <div className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-1">
                            <h4 className="font-bold font-mono text-white text-base leading-tight">
                              {exp.title}
                            </h4>
                            {exp.current && (
                              <span className="px-2 py-1 text-xs font-mono bg-green-500/20 border border-green-500/50 text-green-300 rounded-full">
                                Current
                              </span>
                            )}
                          </div>
                          <p
                            className="text-sm font-mono font-semibold"
                            style={{ color: exp.color }}
                          >
                            {exp.company}
                          </p>
                          <div className="flex flex-wrap gap-2 text-xs text-gray-400 font-mono mt-1">
                            <span>{exp.period}</span>
                            {exp.duration && (
                              <>
                                <span>•</span>
                                <span>{exp.duration}</span>
                              </>
                            )}
                          </div>
                        </div>

                        {/* Expand/Collapse Icon */}
                        <motion.div
                          className="ml-4 p-2 rounded-full bg-gray-800/50 border border-gray-600/30"
                          animate={{ rotate: isExpanded ? 180 : 0 }}
                          transition={{ duration: 0.3 }}
                          whileHover={{
                            scale: 1.1,
                            backgroundColor: `${exp.color}20`,
                          }}
                        >
                          <Icon
                            icon="mdi:chevron-down"
                            className="text-lg text-gray-400"
                            style={{
                              color: isExpanded ? exp.color : undefined,
                            }}
                          />
                        </motion.div>
                      </div>
                    </div>

                    {/* Expandable Content */}
                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{
                            duration: 0.3,
                            ease: "easeInOut",
                          }}
                          className="overflow-hidden"
                        >
                          <div className="px-4 pb-4 border-t border-gray-700/30">
                            {/* Location and Type */}
                            {exp.location && (
                              <div className="flex flex-wrap gap-2 text-xs text-gray-500 font-mono mt-3">
                                <Icon
                                  icon="mdi:map-marker"
                                  className="text-sm"
                                />
                                <span>{exp.location}</span>
                                {exp.type && (
                                  <>
                                    <span>•</span>
                                    <span>{exp.type}</span>
                                  </>
                                )}
                              </div>
                            )}

                            {/* Description */}
                            <p className="text-gray-300 font-mono text-sm leading-relaxed mt-3">
                              {exp.description}
                            </p>

                            {/* Skills */}
                            {exp.skills && exp.skills.length > 0 && (
                              <div className="mt-4">
                                <h5 className="text-xs font-mono text-gray-400 mb-2 flex items-center gap-2">
                                  <Icon
                                    icon="mdi:code-tags"
                                    className="text-sm"
                                  />
                                  Technologies & Skills:
                                </h5>
                                <div className="flex flex-wrap gap-2">
                                  {exp.skills
                                    .slice(0, 10)
                                    .map((skill, skillIndex) => (
                                      <motion.span
                                        key={skill}
                                        className="px-2 py-1 text-xs font-mono rounded border"
                                        style={{
                                          borderColor: `${exp.color}40`,
                                          backgroundColor: `${exp.color}10`,
                                          color: exp.color,
                                        }}
                                        initial={{
                                          opacity: 0,
                                          scale: 0.8,
                                          y: 10,
                                        }}
                                        animate={{
                                          opacity: 1,
                                          scale: 1,
                                          y: 0,
                                        }}
                                        transition={{
                                          delay: skillIndex * 0.05,
                                          duration: 0.2,
                                        }}
                                        whileHover={{
                                          scale: 1.05,
                                          y: -2,
                                        }}
                                      >
                                        {skill}
                                      </motion.span>
                                    ))}
                                  {exp.skills.length > 10 && (
                                    <motion.span
                                      className="px-2 py-1 text-xs font-mono rounded border border-gray-600/50 bg-gray-800/50 text-gray-400"
                                      initial={{ opacity: 0, scale: 0.8 }}
                                      animate={{ opacity: 1, scale: 1 }}
                                      transition={{ delay: 0.5 }}
                                    >
                                      +{exp.skills.length - 10} more
                                    </motion.span>
                                  )}
                                </div>
                              </div>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>

          {/* Instructions */}
          <motion.div
            className="mt-6 p-4 bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-pink-500/10 backdrop-blur-sm border border-gray-700/50 rounded-xl"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.8, duration: 0.6 }}
          >
            <div className="text-center">
              <p className="text-gray-400 font-mono text-sm flex items-center justify-center gap-2">
                <Icon
                  icon="mdi:information"
                  className="text-lg"
                  style={{ color: "#00D4FF" }}
                />
                Click on any experience card or timeline dot to expand/collapse
                details
              </p>
            </div>
          </motion.div>

          {/* Career Summary */}
          <motion.div
            className="mt-6 p-6 bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-pink-500/10 backdrop-blur-sm border border-gray-700/50 rounded-2xl"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 1, duration: 0.6 }}
          >
            <div className="text-center">
              <h4 className="text-lg font-bold font-mono text-white mb-2">
                Career Journey
              </h4>
              <p className="text-gray-300 font-mono text-sm">
                <span className="text-cyan-400 font-semibold">7+ years</span> of
                professional experience •
                <span className="text-purple-400 font-semibold">
                  {" "}
                  {experiences.length} positions
                </span>{" "}
                •
                <span className="text-pink-400 font-semibold">
                  {" "}
                  Multiple tech stacks
                </span>
              </p>
              <div className="mt-4 flex flex-wrap justify-center gap-4 text-xs font-mono text-gray-400">
                <span>From Junior Developer to CTO</span>
                <span>•</span>
                <span>International Experience</span>
                <span>•</span>
                <span>Leadership & Technical Excellence</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
        {/* TEAM SECTION - Now below both columns */}
        <motion.div
          className="mt-20 space-y-8"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.h3
            className="text-2xl font-bold font-mono text-cyan-400 mb-8"
            variants={itemVariants}
          >
            Supported with Elite Development Team
          </motion.h3>

          <motion.p
            className="text-gray-300 font-mono text-sm leading-relaxed mb-8"
            variants={itemVariants}
          >
            <Icon icon="mdi:star" className="inline mr-2 text-yellow-400" />I
            cooperate abd lead my specialized team assembled for{" "}
            <span className="text-cyan-400 font-semibold">bigger projects</span>{" "}
            and{" "}
            <span className="text-purple-400 font-semibold">
              serious clients that require the big amount of work
            </span>
            . Each member brings unique expertise for{" "}
            <span className="text-pink-400 font-semibold">special tasks</span>{" "}
            requiring the highest level of technical excellence.
          </motion.p>

          {/* Team Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Harun Musa */}
            <motion.div
              className="bg-black/30 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 text-center group hover:border-yellow-500/50 transition-all duration-300"
              variants={itemVariants}
              whileHover={{
                scale: 1.02,
                y: -5,
                boxShadow: "0 0 30px rgba(234, 179, 8, 0.2)",
              }}
            >
              <div className="relative mb-4">
                <motion.div
                  className="w-20 h-20 mx-auto relative rounded-md border-2 border-gray-600/50 group-hover:border-yellow-400/70 transition-all duration-300 bg-gradient-to-br from-yellow-400/20 via-orange-400/20 to-red-400/20 flex items-center justify-center"
                  whileHover={{ scale: 1.1 }}
                >
                  <Icon
                    icon="mdi:account-circle"
                    className="text-4xl text-yellow-400 opacity-80"
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-yellow-400/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-md" />
                </motion.div>
              </div>
              <h4 className="font-bold font-mono text-white mb-1">
                Harun Musa
              </h4>
              <p className="text-yellow-400 font-mono text-sm mb-3">
                Software Engineer
              </p>
              <div className="flex justify-center space-x-2">
                <motion.div
                  className="w-2 h-2 bg-yellow-400 rounded-full"
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: 0.3 }}
                />
                <motion.div
                  className="w-2 h-2 bg-orange-400 rounded-full"
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: 0.6 }}
                />
                <motion.div
                  className="w-2 h-2 bg-red-400 rounded-full"
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: 0.9 }}
                />
              </div>
            </motion.div>

            {/* Aid Puska */}
            <motion.div
              className="bg-black/30 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 text-center group hover:border-cyan-500/50 transition-all duration-300"
              variants={itemVariants}
              whileHover={{
                scale: 1.02,
                y: -5,
                boxShadow: "0 0 30px rgba(6, 182, 212, 0.2)",
              }}
            >
              <div className="relative mb-4">
                <motion.div
                  className="w-20 h-20 mx-auto relative rounded-md overflow-hidden border-2 border-gray-600/50 group-hover:border-cyan-400/70 transition-all duration-300"
                  whileHover={{ scale: 1.1 }}
                >
                  <Image
                    src="/faces/aid.jpg"
                    alt="Aid Puska"
                    fill
                    className="object-cover"
                    sizes="80px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </motion.div>
              </div>
              <h4 className="font-bold font-mono text-white mb-1">Aid Puska</h4>
              <p className="text-cyan-400 font-mono text-sm mb-3">
                Software Engineer
              </p>
              <div className="flex justify-center space-x-2">
                <motion.div
                  className="w-2 h-2 bg-cyan-400 rounded-full"
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: 0 }}
                />
                <motion.div
                  className="w-2 h-2 bg-purple-400 rounded-full"
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: 0.3 }}
                />
                <motion.div
                  className="w-2 h-2 bg-pink-400 rounded-full"
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: 0.6 }}
                />
              </div>
            </motion.div>

            {/* Haris Velic */}
            <motion.div
              className="bg-black/30 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 text-center group hover:border-purple-500/50 transition-all duration-300"
              variants={itemVariants}
              whileHover={{
                scale: 1.02,
                y: -5,
                boxShadow: "0 0 30px rgba(139, 92, 246, 0.2)",
              }}
            >
              <div className="relative mb-4">
                <motion.div
                  className="w-20 h-20 mx-auto relative rounded-md overflow-hidden border-2 border-gray-600/50 group-hover:border-purple-400/70 transition-all duration-300"
                  whileHover={{ scale: 1.1 }}
                >
                  <Image
                    src="/faces/haris.png"
                    alt="Haris Velic"
                    fill
                    className="object-cover"
                    sizes="80px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-400/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </motion.div>
              </div>
              <h4 className="font-bold font-mono text-white mb-1">
                Haris Velic
              </h4>
              <p className="text-purple-400 font-mono text-sm mb-3">
                Software Engineer
              </p>
              <div className="flex justify-center space-x-2">
                <motion.div
                  className="w-2 h-2 bg-purple-400 rounded-full"
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: 0.2 }}
                />
                <motion.div
                  className="w-2 h-2 bg-pink-400 rounded-full"
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
                />
                <motion.div
                  className="w-2 h-2 bg-cyan-400 rounded-full"
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: 0.8 }}
                />
              </div>
            </motion.div>

            {/* Tarik Velic */}
            <motion.div
              className="bg-black/30 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 text-center group hover:border-pink-500/50 transition-all duration-300"
              variants={itemVariants}
              whileHover={{
                scale: 1.02,
                y: -5,
                boxShadow: "0 0 30px rgba(236, 72, 153, 0.2)",
              }}
            >
              <div className="relative mb-4">
                <motion.div
                  className="w-20 h-20 mx-auto relative rounded-md overflow-hidden border-2 border-gray-600/50 group-hover:border-pink-400/70 transition-all duration-300"
                  whileHover={{ scale: 1.1 }}
                >
                  <Image
                    src="/faces/tarik.png"
                    alt="Tarik Velic"
                    fill
                    className="object-cover"
                    sizes="80px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-br from-pink-400/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </motion.div>
              </div>
              <h4 className="font-bold font-mono text-white mb-1">
                Tarik Velic
              </h4>
              <p className="text-pink-400 font-mono text-sm mb-3">
                Software Engineer
              </p>
              <div className="flex justify-center space-x-2">
                <motion.div
                  className="w-2 h-2 bg-pink-400 rounded-full"
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: 0.1 }}
                />
                <motion.div
                  className="w-2 h-2 bg-cyan-400 rounded-full"
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: 0.4 }}
                />
                <motion.div
                  className="w-2 h-2 bg-purple-400 rounded-full"
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 1.5, repeat: Infinity, delay: 0.7 }}
                />
              </div>
            </motion.div>
          </div>

          {/* Team Stats & Description */}
          <motion.div
            className="mt-8 p-6 bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-pink-500/10 backdrop-blur-sm border border-gray-700/50 rounded-2xl"
            variants={itemVariants}
          >
            <div className="text-center">
              <h4 className="text-lg font-bold font-mono text-white mb-4">
                <Icon
                  icon="mdi:crown"
                  className="inline mr-2 text-yellow-400"
                />
                One Team, Unlimited Possibilities
              </h4>
              <p className="text-gray-300 font-mono text-sm mb-6">
                When projects demand excellence and clients expect perfection,
                our elite team delivers. Specialized expertise, seamless
                collaboration, and proven results for the most challenging
                technical requirements.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                <div className="p-4 bg-black/20 rounded-xl border border-gray-700/30">
                  <div className="text-2xl font-bold font-mono bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
                    100%
                  </div>
                  <div className="text-xs text-gray-400 font-mono">
                    Success Rate
                  </div>
                </div>
                <div className="p-4 bg-black/20 rounded-xl border border-gray-700/30">
                  <div className="text-2xl font-bold font-mono bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
                    24/7
                  </div>
                  <div className="text-xs text-gray-400 font-mono">
                    Availability
                  </div>
                </div>
                <div className="p-4 bg-black/20 rounded-xl border border-gray-700/30">
                  <div className="text-2xl font-bold font-mono bg-gradient-to-r from-pink-400 to-yellow-500 bg-clip-text text-transparent">
                    4
                  </div>
                  <div className="text-xs text-gray-400 font-mono">
                    Expert Engineers
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
