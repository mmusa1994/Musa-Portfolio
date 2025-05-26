import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Icon } from "@iconify/react";
import Image from "next/image";

const Navbar = ({ data }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");
  const [lastSectionChangeTime, setLastSectionChangeTime] = useState(0);

  // Use data from props or fallback to default
  const navItems = data?.links?.map((link) => ({
    id: link.href.replace("#", ""),
    label: link.name,
    icon: getIconForSection(link.name),
  }));

  const logo = data?.logo || "&lt;Musa/&gt;";

  // Helper function to get appropriate icon for each section
  function getIconForSection(sectionName) {
    const iconMap = {
      Home: "mdi:home-outline",
      Services: "mdi:tools",
      Projects: "mdi:folder-multiple-outline",
      About: "mdi:account-outline",
      Contact: "mdi:email-outline",
    };
    return iconMap[sectionName] || "mdi:circle";
  }

  // Helper function to get section descriptions
  function getSectionDescription(sectionId) {
    const descriptions = {
      hero: "Welcome home",
      services: "What I offer",
      projects: "My work",
      about: "Know me better",
      contact: "Let's connect",
    };
    return descriptions[sectionId] || "";
  }

  // Function to get the currently visible section (simplified and more stable)
  const getCurrentSection = () => {
    const scrollPosition = window.scrollY + 150; // Add offset for navbar height

    // Use simple position-based detection with hysteresis
    for (let i = navItems.length - 1; i >= 0; i--) {
      const section = document.getElementById(navItems[i].id);
      if (section) {
        const sectionTop = section.offsetTop - 200; // Add buffer to prevent rapid switching
        if (scrollPosition >= sectionTop) {
          return navItems[i].id;
        }
      }
    }

    return navItems[0]?.id || "hero"; // Default to first section
  };

  // Throttle function for performance
  const throttle = (func, delay) => {
    let timeoutId;
    let lastExecTime = 0;
    return function (...args) {
      const currentTime = Date.now();

      if (currentTime - lastExecTime > delay) {
        func.apply(this, args);
        lastExecTime = currentTime;
      } else {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => {
          func.apply(this, args);
          lastExecTime = Date.now();
        }, delay - (currentTime - lastExecTime));
      }
    };
  };

  useEffect(() => {
    const handleScroll = throttle(() => {
      setScrolled(window.scrollY > 50);

      // Update active section based on scroll position with debouncing
      const currentSection = getCurrentSection();
      const currentTime = Date.now();

      if (
        currentSection !== activeSection &&
        currentTime - lastSectionChangeTime > 300 // 300ms debounce
      ) {
        setActiveSection(currentSection);
        setLastSectionChangeTime(currentTime);
      }
    }, 150); // Increased throttle to 150ms for more stability

    // Set initial active section
    const initialSection = getCurrentSection();
    setActiveSection(initialSection);

    // Also update on resize to recalculate section positions
    const handleResize = throttle(() => {
      const currentSection = getCurrentSection();
      setActiveSection(currentSection);
    }, 250);

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, [activeSection, lastSectionChangeTime]);

  const handleNavClick = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
    setActiveSection(sectionId);
    setLastSectionChangeTime(Date.now()); // Reset debounce timer for immediate manual changes
    setIsOpen(false);
  };

  const hamburgerVariants = {
    closed: {
      rotate: 0,
      scale: 1,
    },
    open: {
      rotate: 180,
      scale: 1.1,
    },
  };

  const lineVariants = {
    closed: {
      rotate: 0,
      y: 0,
      opacity: 1,
    },
    open: {
      rotate: 45,
      y: 0,
      opacity: 1,
    },
    openMiddle: {
      opacity: 0,
      x: 20,
    },
    openBottom: {
      rotate: -45,
      y: -8,
    },
  };

  const sidebarVariants = {
    closed: {
      x: "100%",
      opacity: 0,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 40,
      },
    },
    open: {
      x: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 40,
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    closed: {
      x: 50,
      opacity: 0,
    },
    open: {
      x: 0,
      opacity: 1,
    },
  };

  const desktopItemVariants = {
    rest: {
      scale: 1,
      y: 0,
    },
    hover: {
      scale: 1.05,
      y: -2,
      transition: {
        duration: 0.2,
        ease: "easeOut",
      },
    },
  };

  return (
    <>
      {/* Desktop Navbar */}
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-black/90 backdrop-blur-md border-b border-purple-500/20 shadow-lg shadow-purple-500/10"
            : "bg-black/20 backdrop-blur-sm"
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center justify-between">
            {/* Logo */}
            <motion.div
              className="font-mono text-xl lg:text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {logo}
            </motion.div>

            {/* Desktop Menu */}
            <div className="flex items-center space-x-6 xl:space-x-8">
              {navItems.map((item, index) => (
                <motion.button
                  key={item.id}
                  className={`relative font-mono text-sm transition-all duration-300 ${
                    activeSection === item.id
                      ? "text-cyan-400 font-semibold"
                      : "text-gray-300 hover:text-white"
                  }`}
                  style={
                    activeSection === item.id
                      ? {
                          textShadow: "0 0 8px rgba(34, 211, 238, 0.6)",
                        }
                      : {}
                  }
                  variants={desktopItemVariants}
                  initial="rest"
                  whileHover="hover"
                  onClick={() => handleNavClick(item.id)}
                >
                  <span className="flex items-center gap-2">
                    <Icon icon={item.icon} className="text-lg" />
                    {item.label}
                  </span>

                  {/* Active indicator */}
                  {activeSection === item.id && (
                    <motion.div
                      className="absolute -bottom-2 left-0 right-0 h-0.5 bg-gradient-to-r from-cyan-400 to-purple-500"
                      layoutId="activeIndicator"
                      style={{
                        boxShadow: `0 0 10px rgba(34, 211, 238, 0.5)`,
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 40,
                        mass: 1,
                      }}
                    />
                  )}

                  {/* Hover glow */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-cyan-400/10 to-purple-500/10 rounded-lg -z-10"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileHover={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.2 }}
                  />
                </motion.button>
              ))}
            </div>
          </div>

          {/* Mobile Navigation */}
          <div className="lg:hidden flex items-center justify-between">
            {/* Mobile Logo */}
            <motion.div
              className="font-mono text-lg sm:text-xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent"
              whileHover={{ scale: 1.05 }}
            >
              {logo}
            </motion.div>

            {/* Hamburger Menu */}
            <motion.button
              className="relative p-2 z-50 touch-manipulation"
              onClick={() => setIsOpen(!isOpen)}
              variants={hamburgerVariants}
              animate={isOpen ? "open" : "closed"}
            >
              <div className="w-6 h-6 relative">
                {/* Hamburger Lines with Advanced Animation */}
                <motion.span
                  className="absolute block w-6 h-0.5 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full shadow-lg shadow-purple-500/50"
                  style={{ top: "6px" }}
                  variants={lineVariants}
                  animate={isOpen ? "open" : "closed"}
                />
                <motion.span
                  className="absolute block w-6 h-0.5 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full shadow-lg shadow-purple-500/50"
                  style={{ top: "12px" }}
                  variants={lineVariants}
                  animate={isOpen ? "openMiddle" : "closed"}
                />
                <motion.span
                  className="absolute block w-6 h-0.5 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full shadow-lg shadow-purple-500/50"
                  style={{ top: "18px" }}
                  variants={lineVariants}
                  animate={isOpen ? "openBottom" : "closed"}
                />
              </div>

              {/* Rotating backdrop */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-purple-500/20 to-cyan-500/20 rounded-full blur-sm"
                animate={{
                  rotate: isOpen ? 360 : 0,
                  scale: isOpen ? 1.5 : 1,
                }}
                transition={{ duration: 0.3 }}
              />
            </motion.button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
            />

            {/* Sidebar */}
            <motion.div
              className="fixed top-0 right-0 h-full w-72 sm:w-80 bg-gradient-to-br from-black/90 via-purple-900/50 to-black/90 backdrop-blur-xl border-l border-purple-500/30 z-40 lg:hidden"
              variants={sidebarVariants}
              initial="closed"
              animate="open"
              exit="closed"
            >
              {/* Sidebar Content */}
              <div className="pt-20 sm:pt-20 px-4 sm:px-6">
                {/* Profile Section */}
                <motion.div
                  className="text-center mb-8 pb-6 border-b border-purple-500/20"
                  variants={itemVariants}
                >
                  <motion.div
                    className="w-16 h-16 mx-auto mb-4 relative"
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.3 }}
                  >
                    <motion.div
                      className="relative w-full h-full rounded-md overflow-hidden border border-gray-700/50 shadow-[0_0_15px_rgba(0,212,255,0.3)]"
                      transition={{ duration: 0.3 }}
                    >
                      <Image
                        src="/faces/mm.jpg"
                        alt="Muhamed Musa"
                        fill
                        className="object-cover"
                        sizes="64px"
                        quality={95}
                      />

                      {/* Rim Light Effect */}
                      <div className="absolute inset-0 rounded-full bg-gradient-to-br from-transparent via-transparent to-cyan-400/20" />
                    </motion.div>
                  </motion.div>
                  <h3 className="font-mono text-white text-lg">Muhamed Musa</h3>
                  <p className="font-mono text-gray-400 text-sm">
                    Full-Stack Developer
                  </p>
                </motion.div>

                {/* Navigation Items */}
                <div className="space-y-4">
                  {navItems.map((item, index) => (
                    <motion.button
                      key={item.id}
                      className={`w-full p-4 rounded-xl font-mono text-left transition-all duration-300 ${
                        activeSection === item.id
                          ? "bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-500/30 text-cyan-400"
                          : "text-gray-300 hover:bg-purple-500/10 hover:text-white"
                      }`}
                      variants={itemVariants}
                      onClick={() => handleNavClick(item.id)}
                      whileHover={{ x: 10 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <div className="flex items-center gap-4">
                        <Icon icon={item.icon} className="text-2xl" />
                        <div>
                          <div className="font-semibold">{item.label}</div>
                          <div className="text-xs opacity-60">
                            {getSectionDescription(item.id)}
                          </div>
                        </div>
                      </div>

                      {/* Active indicator */}
                      {activeSection === item.id && (
                        <motion.div
                          className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-cyan-400 to-purple-500"
                          layoutId="mobileActiveIndicator"
                          style={{
                            boxShadow: `2px 0 10px rgba(34, 211, 238, 0.5)`,
                          }}
                          transition={{
                            type: "spring",
                            stiffness: 400,
                            damping: 40,
                            mass: 1,
                          }}
                        />
                      )}
                    </motion.button>
                  ))}
                </div>

                {/* Social Links */}
                <motion.div
                  className="pt-4 border-t border-purple-500/20"
                  variants={itemVariants}
                >
                  <div className="flex justify-center space-x-4">
                    {[
                      {
                        icon: "mdi:github",
                        href: "https://github.com/mmusa1994",
                        color: "#FFFFFF",
                        name: "GitHub",
                      },
                      {
                        icon: "mdi:linkedin",
                        href: "https://www.linkedin.com/in/muhamed-musa-2b1521197/",
                        color: "#0A66C2",
                        name: "LinkedIn",
                      },
                      {
                        icon: "mdi:email",
                        href: "mailto:muhamed.musa1994@gmail.com",
                        color: "#EA4335",
                        name: "Email",
                      },
                      {
                        icon: "mdi:whatsapp",
                        href: "https://wa.me/38762211128",
                        color: "#25D366",
                        name: "WhatsApp",
                      },
                    ].map((social, index) => (
                      <motion.a
                        key={social.name}
                        href={social.href}
                        target={
                          social.href.startsWith("mailto:") ? "_self" : "_blank"
                        }
                        rel={
                          social.href.startsWith("mailto:")
                            ? ""
                            : "noopener noreferrer"
                        }
                        className="w-12 h-12 backdrop-blur-md border border-gray-600/30 rounded-xl flex items-center justify-center text-xl hover:scale-110 transition-all duration-300"
                        style={{
                          backgroundColor: `${social.color}15`,
                          borderColor: `${social.color}30`,
                        }}
                        whileHover={{
                          scale: 1.1,
                          backgroundColor: `${social.color}25`,
                          borderColor: `${social.color}50`,
                        }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <Icon
                          icon={social.icon}
                          className="text-xl"
                          style={{ color: social.color }}
                        />
                      </motion.a>
                    ))}
                  </div>
                </motion.div>
              </div>

              {/* Decorative elements */}
              <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
                {[...Array(5)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="absolute w-1 h-1 bg-purple-400 rounded-full opacity-60"
                    style={{
                      left: `${20 + i * 15}%`,
                      top: `${30 + i * 15}%`,
                    }}
                    animate={{
                      y: [-10, 10, -10],
                      opacity: [0.3, 0.8, 0.3],
                    }}
                    transition={{
                      duration: 3 + i * 0.5,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: i * 0.2,
                    }}
                  />
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
