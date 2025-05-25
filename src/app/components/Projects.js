import React, { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Icon } from "@iconify/react";
import Card from "./Card";

const Projects = ({ data }) => {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [hoveredProject, setHoveredProject] = useState(null);
  const [showAllProjects, setShowAllProjects] = useState(false);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { threshold: 0.1 });

  // Use data from props or fallback to default
  const categories = data?.categories;
  const projects = data?.list || [];
  const title = data?.title || "Projects";
  const subtitle =
    data?.subtitle ||
    "Showcasing innovative solutions that push the boundaries of technology";

  const allFilteredProjects =
    selectedCategory === "all"
      ? projects
      : projects.filter((project) => project.category === selectedCategory);

  const filteredProjects = showAllProjects
    ? allFilteredProjects
    : allFilteredProjects.slice(0, 3);

  // Reset expanded state when category changes
  const handleCategoryChange = (categoryId) => {
    setSelectedCategory(categoryId);
    setShowAllProjects(false);
  };

  const toggleShowAllProjects = () => {
    setShowAllProjects(!showAllProjects);
  };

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

  const projectVariants = {
    hidden: { opacity: 0, y: 50, scale: 0.9 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.6, ease: "easeOut" },
    },
    exit: {
      opacity: 0,
      y: -50,
      scale: 0.9,
      transition: { duration: 0.3 },
    },
  };

  const categoryVariants = {
    inactive: { scale: 1, opacity: 0.7 },
    active: {
      scale: 1.05,
      opacity: 1,
      transition: { duration: 0.2 },
    },
  };

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="min-h-screen py-10 px-4 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-black via-black/95 via-black/85 via-black/70 via-black/50 via-black/30 via-black/15 via-black/8 via-black/4 via-black/2 to-transparent" />
      {/* Secondary smooth layer */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/90 via-black/60 via-black/35 via-black/20 via-black/12 via-black/7 via-black/4 via-black/2 via-black/1 to-transparent" />
      {/* Tertiary ultra-smooth layer */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 via-black/25 via-black/15 via-black/9 via-black/5 via-black/3 via-black/1.5 via-black/0.5 to-transparent" />

      {/* Animated Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute inset-0 opacity-5">
          {/* Hexagon Pattern */}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 40 40'%3E%3Cpath d='M20 20l-10-17.32L0 20l10 17.32L20 20z' fill='%23ffffff' fill-opacity='0.1'/%3E%3C/svg%3E")`,
              backgroundSize: "40px 40px",
            }}
          />
        </div>

        {/* Floating Code Snippets */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute font-mono text-xs opacity-10 pointer-events-none"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [-20, 20, -20],
              opacity: [0.05, 0.15, 0.05],
            }}
            transition={{
              duration: 4 + Math.random() * 4,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          >
            {
              [
                "const",
                "function",
                "=>",
                "{}",
                "[]",
                "import",
                "export",
                "async",
              ][i]
            }
          </motion.div>
        ))}
      </div>

      <div className="container mx-auto max-w-7xl relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.h2
            className="text-5xl lg:text-7xl font-bold font-mono mb-6"
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-cyan-400 bg-clip-text text-transparent">
              {title}
            </span>
          </motion.h2>

          <motion.div
            className="h-1 w-32 mx-auto bg-gradient-to-r from-purple-400 to-cyan-400 rounded-full mb-6"
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
          />

          <motion.p
            className="text-xl text-gray-300 max-w-3xl mx-auto font-mono"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            {subtitle}
          </motion.p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          className="flex flex-wrap justify-center gap-4 mb-12"
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {categories.map((category, index) => (
            <motion.button
              key={category.id}
              className={`px-6 py-3 rounded-2xl font-mono text-sm border transition-all duration-300 ${
                selectedCategory === category.id
                  ? "bg-gradient-to-r from-purple-500/20 to-cyan-500/20 border-purple-500/50 text-purple-300"
                  : "bg-black/20 border-gray-600/50 text-gray-400 hover:border-purple-500/30 hover:text-purple-400"
              }`}
              variants={categoryVariants}
              animate={selectedCategory === category.id ? "active" : "inactive"}
              onClick={() => handleCategoryChange(category.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="flex items-center gap-2">
                <Icon icon={category.icon} className="text-lg" />
                {category.label}
              </span>

              {/* Active indicator */}
              {selectedCategory === category.id && (
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-cyan-500/10 rounded-2xl -z-10"
                  layoutId="categoryIndicator"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                />
              )}
            </motion.button>
          ))}
        </motion.div>

        {/* Projects Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                variants={projectVariants}
                onHoverStart={() => setHoveredProject(project.id)}
                onHoverEnd={() => setHoveredProject(null)}
                layout
              >
                <Card
                  title={project.title}
                  description={project.description}
                  image={project.image}
                  icon={project.icon}
                  delay={index * 0.1}
                  className="h-full group"
                >
                  {/* Project Status Badge */}
                  <div className="absolute top-4 left-4">
                    <span
                      className={`px-3 py-1 text-xs font-mono rounded-md border ${
                        project.status === "Completed"
                          ? "bg-green-500/50 border-green-500/80 text-green-300"
                          : project.status === "Active"
                          ? "bg-blue-500/50 border-blue-500/80 text-blue-300"
                          : "bg-yellow-500/50 border-yellow-500/80 text-yellow-300"
                      }`}
                    >
                      {project.status}
                    </span>
                  </div>

                  {/* Project Year */}
                  <div className="absolute top-4 right-4">
                    <span className="px-2 py-1 text-xs font-mono bg-black/50 border border-gray-600/50 rounded text-gray-300">
                      {project.year}
                    </span>
                  </div>

                  {/* Technologies */}
                  <div className="mb-4">
                    <h4 className="text-sm font-mono text-gray-400 mb-2">
                      Tech Stack:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, techIndex) => (
                        <motion.span
                          key={tech}
                          className="px-2 py-1 text-xs font-mono rounded border"
                          style={{
                            borderColor: `${project.color}40`,
                            backgroundColor: `${project.color}10`,
                            color: project.color,
                          }}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: index * 0.1 + techIndex * 0.05 }}
                          whileHover={{ scale: 1.05 }}
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </div>
                  </div>

                  {/* Key Features */}
                  <div className="mb-auto">
                    <h4 className="text-sm font-mono text-gray-400 mb-2">
                      Key Features:
                    </h4>
                    <ul className="space-y-1">
                      {project.features
                        .slice(0, 3)
                        .map((feature, featureIndex) => (
                          <motion.li
                            key={feature}
                            className="flex items-center text-xs font-mono text-gray-300"
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{
                              delay: index * 0.1 + 0.3 + featureIndex * 0.1,
                            }}
                          >
                            <span
                              className="w-1 h-1 rounded-full mr-2"
                              style={{ backgroundColor: project.color }}
                            />
                            {feature}
                          </motion.li>
                        ))}
                    </ul>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3 mt-6">
                    <motion.a
                      target="_blank"
                      href={project.github}
                      className="flex-1 py-2 px-4 rounded-lg font-mono text-xs border text-center transition-all duration-300"
                      style={{
                        borderColor: `${project.color}40`,
                        color: project.color,
                      }}
                      whileHover={{
                        scale: 1.02,
                        backgroundColor: `${project.color}10`,
                      }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <span className="flex items-center justify-center gap-1">
                        <Icon icon="mdi:github" className="text-sm" />
                        Code
                      </span>
                    </motion.a>

                    <motion.a
                      href={project.live}
                      target="_blank"
                      className="flex-1 py-2 px-4 rounded-lg font-mono text-xs text-center transition-all duration-300"
                      style={{
                        backgroundColor: `${project.color}20`,
                        color: project.color,
                        border: `1px solid ${project.color}50`,
                      }}
                      whileHover={{
                        scale: 1.02,
                        backgroundColor: `${project.color}30`,
                      }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <span className="flex items-center justify-center gap-1">
                        <Icon icon="mdi:rocket-launch" className="text-sm" />
                        Live
                      </span>
                    </motion.a>
                  </div>

                  {/* Hover Overlay */}
                  {hoveredProject === project.id && (
                    <motion.div
                      className="absolute inset-0 pointer-events-none rounded-2xl"
                      style={{
                        background: `linear-gradient(135deg, ${project.color}05, transparent)`,
                      }}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    />
                  )}
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* CTA Section */}
        {allFilteredProjects.length > 3 && (
          <motion.div
            className="text-center mt-20"
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <motion.button
              onClick={toggleShowAllProjects}
              className="px-8 py-4 bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 text-white font-mono rounded-2xl border border-purple-500/30 transition-all duration-300"
              whileHover={{
                scale: 1.05,
                boxShadow: "0 0 30px rgba(139, 92, 246, 0.3)",
              }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="flex items-center gap-2">
                {showAllProjects ? (
                  <>
                    Show Less
                    <motion.span
                      animate={{ y: [0, -3, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <Icon icon="mdi:chevron-up" className="text-lg" />
                    </motion.span>
                  </>
                ) : (
                  <>
                    View All Projects ({allFilteredProjects.length - 3} more)
                    <motion.span
                      animate={{ y: [0, 3, 0] }}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      <Icon icon="mdi:chevron-down" className="text-lg" />
                    </motion.span>
                  </>
                )}
              </span>
            </motion.button>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Projects;
