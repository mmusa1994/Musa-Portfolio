import React, { useState, useRef, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { Icon } from "@iconify/react";

const Contact = ({ data }) => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { threshold: 0.1 });
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [hoveredSocial, setHoveredSocial] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success', 'error', null
  const [floatingIcons, setFloatingIcons] = useState([]);

  useEffect(() => {
    setFloatingIcons(
      Array.from({ length: 10 }, () => ({
        left: Math.random() * 100,
        top: Math.random() * 100,
        duration: 6 + Math.random() * 4,
        delay: Math.random() * 3,
      }))
    );
  }, []);

  // Use data from props or fallback to default
  const socialLinks = data?.socialLinks || [];
  const title = data?.title || "Let's Connect";
  const subtitle =
    data?.subtitle ||
    "Ready to bring your ideas to life? Let's discuss your project and create something amazing together.";
  const formConfig = data?.form || {};
  const ctaData = data?.cta || {};

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    // Clear status when user starts typing
    if (submitStatus) setSubmitStatus(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok) {
        setSubmitStatus("success");
        // Reset form
        setFormData({
          name: "",
          email: "",
          subject: "",
          message: "",
        });
      } else {
        throw new Error(result.error || "Failed to send message");
      }
    } catch (error) {
      setSubmitStatus("error");
      console.error("Error sending message:", error);
    } finally {
      setIsSubmitting(false);
    }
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

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  const formVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="min-h-screen py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
    >
      {/* Enhanced Background */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 via-black/25 via-black/15 via-black/9 via-black/5 via-black/3 via-black/1.5 via-black/0.5 to-transparent" />

      {/* Animated Background - Responsive */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Floating Email Icons - Hidden on mobile */}
        {floatingIcons.map((item, i) => (
          <motion.div
            key={i}
            className="absolute text-2xl sm:text-3xl lg:text-4xl opacity-5 hidden sm:block"
            style={{
              left: `${item.left}%`,
              top: `${item.top}%`,
            }}
            animate={{
              y: [-30, 30, -30],
              rotate: [0, 180, 360],
              scale: [0.8, 1.2, 0.8],
            }}
            transition={{
              duration: item.duration,
              repeat: Infinity,
              ease: "easeInOut",
              delay: item.delay,
            }}
          >
            <Icon
              icon={
                [
                  "mdi:email",
                  "mdi:chat",
                  "mdi:cellphone",
                  "mdi:web",
                  "mdi:laptop",
                ][i % 5]
              }
              className="text-2xl sm:text-3xl lg:text-4xl"
            />
          </motion.div>
        ))}

        {/* Connection Lines - Responsive */}
        <svg
          className="absolute inset-0 w-full h-full opacity-5 sm:opacity-10"
          viewBox="0 0 1200 800"
        >
          {[...Array(3)].map((_, i) => (
            <motion.path
              key={i}
              d={`M${200 + i * 200},100 Q${400 + i * 100},300 ${
                600 + i * 100
              },200 T${800 + i * 100},400`}
              stroke="url(#gradient)"
              strokeWidth="1"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{
                duration: 4,
                repeat: Infinity,
                repeatType: "reverse",
                delay: i * 0.5,
              }}
            />
          ))}
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#06B6D4" />
              <stop offset="100%" stopColor="#8B5CF6" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="container mx-auto max-w-7xl relative z-10">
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
            <span className="bg-gradient-to-r from-pink-500 via-red-500 to-yellow-500 bg-clip-text text-transparent">
              {title}
            </span>
          </motion.h2>

          <motion.div
            className="h-1 w-20 sm:w-24 lg:w-32 mx-auto bg-gradient-to-r from-pink-500 to-yellow-500 rounded-full mb-4 sm:mb-6"
            variants={itemVariants}
          />

          <motion.p
            className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-300 max-w-2xl lg:max-w-3xl mx-auto font-mono px-4"
            variants={itemVariants}
          >
            {subtitle}
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16">
          {/* Contact Info & Social Links - Responsive */}
          <motion.div
            className="space-y-6 sm:space-y-8"
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            <motion.div
              className="bg-black/40 backdrop-blur-md border border-gray-700/50 rounded-2xl sm:rounded-3xl p-6 sm:p-8"
              variants={itemVariants}
            >
              <h3 className="text-xl sm:text-2xl font-bold font-mono text-cyan-400 mb-6 sm:mb-8 text-center">
                Get In Touch
              </h3>

              <div className="space-y-4 sm:space-y-6">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.name}
                    href={social.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block p-3 sm:p-4 bg-black/20 backdrop-blur-sm border border-gray-700/50 rounded-xl sm:rounded-2xl transition-all duration-300 hover:border-gray-600/70"
                    variants={itemVariants}
                    onHoverStart={() => setHoveredSocial(social.name)}
                    onHoverEnd={() => setHoveredSocial(null)}
                    whileHover={{ scale: 1.01, x: 5 }}
                    whileTap={{ scale: 0.99 }}
                  >
                    <div className="flex items-center gap-3 sm:gap-4">
                      <motion.div
                        className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl flex items-center justify-center text-lg sm:text-xl lg:text-2xl flex-shrink-0"
                        style={{
                          background:
                            hoveredSocial === social.name
                              ? `linear-gradient(135deg, ${social.color}40, ${social.color}20)`
                              : "rgba(255,255,255,0.05)",
                        }}
                        animate={{
                          rotate:
                            hoveredSocial === social.name ? [0, 5, -5, 0] : 0,
                        }}
                        transition={{ duration: 0.3 }}
                      >
                        <Icon
                          icon={social.icon}
                          className="text-lg sm:text-xl lg:text-2xl"
                          style={{
                            color:
                              social.name === "GitHub"
                                ? "#FFFFFF"
                                : social.color,
                          }}
                        />
                      </motion.div>

                      <div className="flex-1 min-w-0">
                        <h4 className="font-mono text-white font-semibold text-sm sm:text-base">
                          {social.name}
                        </h4>
                        <p
                          className="font-mono text-xs sm:text-sm truncate"
                          style={{ color: social.color }}
                        >
                          {social.value}
                        </p>
                      </div>

                      <motion.div
                        className="text-gray-400 flex-shrink-0"
                        animate={{
                          x: hoveredSocial === social.name ? 3 : 0,
                        }}
                        transition={{ duration: 0.2 }}
                      >
                        <Icon
                          icon="mdi:arrow-right"
                          className="text-base sm:text-lg"
                        />
                      </motion.div>
                    </div>

                    {/* Hover Glow Effect */}
                    {hoveredSocial === social.name && (
                      <motion.div
                        className="absolute inset-0 rounded-xl sm:rounded-2xl pointer-events-none"
                        style={{
                          background: `linear-gradient(135deg, ${social.color}10, transparent)`,
                        }}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                      />
                    )}
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Availability Status - Responsive */}
            <motion.div
              className="bg-black/40 backdrop-blur-md border border-gray-700/50 rounded-2xl sm:rounded-3xl p-4 sm:p-6"
              variants={itemVariants}
            >
              <div className="flex items-center gap-3 sm:gap-4">
                <motion.div
                  className="w-3 h-3 sm:w-4 sm:h-4 bg-green-500 rounded-full flex-shrink-0"
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [1, 0.7, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                  }}
                />
                <div className="min-w-0">
                  <h4 className="font-mono text-green-400 font-semibold text-sm sm:text-base">
                    Available for Projects
                  </h4>
                  <p className="font-mono text-gray-400 text-xs sm:text-sm">
                    Currently accepting new clients and exciting opportunities
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Contact Form - Responsive */}
          <motion.div
            className="bg-black/40 backdrop-blur-md border border-gray-700/50 rounded-2xl sm:rounded-3xl p-6 sm:p-8"
            variants={formVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            <h3 className="text-xl sm:text-2xl font-bold font-mono text-cyan-400 mb-6 sm:mb-8 text-center">
              Send Message
            </h3>

            {/* Status Messages */}
            {submitStatus === "success" && (
              <motion.div
                className="mb-6 p-4 bg-green-500/20 border border-green-500/50 rounded-lg"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="flex items-center gap-2">
                  <Icon
                    icon="mdi:check-circle"
                    className="text-green-400 text-lg"
                  />
                  <p className="text-green-300 font-mono text-sm">
                    Message sent successfully! I&apos;ll get back to you soon.
                  </p>
                </div>
              </motion.div>
            )}

            {submitStatus === "error" && (
              <motion.div
                className="mb-6 p-4 bg-red-500/20 border border-red-500/50 rounded-lg"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <div className="flex items-center gap-2">
                  <Icon
                    icon="mdi:alert-circle"
                    className="text-red-400 text-lg"
                  />
                  <p className="text-red-300 font-mono text-sm">
                    Failed to send message. Please try again or contact me
                    directly.
                  </p>
                </div>
              </motion.div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
              {(
                formConfig.fields || [
                  {
                    name: "name",
                    label: "Name",
                    type: "text",
                    required: true,
                    placeholder: "Your full name",
                  },
                  {
                    name: "email",
                    label: "Email",
                    type: "email",
                    required: true,
                    placeholder: "your.email@example.com",
                  },
                  {
                    name: "subject",
                    label: "Subject",
                    type: "text",
                    required: true,
                    placeholder: "Project discussion",
                  },
                  {
                    name: "message",
                    label: "Message",
                    type: "textarea",
                    required: true,
                    placeholder:
                      "Tell me about your project, goals, and how I can help you achieve them...",
                  },
                ]
              ).map((field) => (
                <motion.div key={field.name} variants={itemVariants}>
                  <label className="block font-mono text-gray-300 text-xs sm:text-sm mb-2">
                    {field.label} {field.required && "*"}
                  </label>
                  {field.type === "textarea" ? (
                    <motion.textarea
                      name={field.name}
                      value={formData[field.name]}
                      onChange={handleInputChange}
                      required={field.required}
                      rows={4}
                      disabled={isSubmitting}
                      className="w-full p-3 sm:p-4 bg-black/30 border border-gray-600/50 rounded-lg sm:rounded-xl font-mono text-white placeholder-gray-500 focus:border-cyan-500/50 focus:outline-none transition-all duration-300 resize-none text-sm sm:text-base disabled:opacity-50 disabled:cursor-not-allowed"
                      placeholder={field.placeholder}
                      whileFocus={{ scale: 1.01 }}
                    />
                  ) : (
                    <motion.input
                      type={field.type}
                      name={field.name}
                      value={formData[field.name]}
                      onChange={handleInputChange}
                      required={field.required}
                      disabled={isSubmitting}
                      className="w-full p-3 sm:p-4 bg-black/30 border border-gray-600/50 rounded-lg sm:rounded-xl font-mono text-white placeholder-gray-500 focus:border-cyan-500/50 focus:outline-none transition-all duration-300 text-sm sm:text-base disabled:opacity-50 disabled:cursor-not-allowed"
                      placeholder={field.placeholder}
                      whileFocus={{ scale: 1.01 }}
                    />
                  )}
                </motion.div>
              ))}

              {/* Submit Button - Responsive */}
              <motion.button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 sm:py-4 bg-slate-800 hover:bg-slate-700 text-white font-mono rounded-xl sm:rounded-2xl border border-white/10 hover:border-cyan-400/40 transition-all duration-300 text-sm sm:text-base disabled:opacity-50 disabled:cursor-not-allowed"
                variants={itemVariants}
                whileHover={
                  !isSubmitting
                    ? {
                        scale: 1.02,
                        boxShadow: "0 0 30px rgba(236, 72, 153, 0.3)",
                      }
                    : {}
                }
                whileTap={!isSubmitting ? { scale: 0.98 } : {}}
              >
                <span className="flex items-center justify-center gap-1.5 sm:gap-2">
                  {isSubmitting ? (
                    <>
                      <motion.div
                        className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                        animate={{ rotate: 360 }}
                        transition={{
                          duration: 1,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                      />
                      Sending...
                    </>
                  ) : (
                    <>
                      {formConfig.submitText || "Send Message"}
                      <motion.span
                        animate={{ x: [0, 5, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <Icon
                          icon="mdi:email-outline"
                          className="text-base sm:text-lg"
                        />
                      </motion.span>
                    </>
                  )}
                </span>
              </motion.button>
            </form>

            {/* Form Footer - Responsive */}
            <motion.p
              className="text-center text-gray-400 font-mono text-xs sm:text-sm mt-4 sm:mt-6"
              variants={itemVariants}
            >
              {formConfig.footerText || "Usually responds within 24 hours"}
            </motion.p>
          </motion.div>
        </div>

        {/* CTA Section - Responsive */}
        <motion.div
          className="text-center mt-16 sm:mt-20"
          variants={itemVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          <motion.div
            className="bg-gradient-to-r from-pink-500/10 via-purple-500/10 to-cyan-500/10 backdrop-blur-md border border-gray-700/50 rounded-2xl sm:rounded-3xl p-6 sm:p-8"
            whileHover={{ scale: 1.01 }}
            transition={{ duration: 0.3 }}
          >
            <h3 className="text-lg sm:text-xl lg:text-2xl font-bold font-mono text-white mb-3 sm:mb-4">
              {ctaData.title || "Ready to Start Your Project?"}
            </h3>
            <p className="text-sm sm:text-base text-gray-300 font-mono mb-4 sm:mb-6 px-2">
              {ctaData.description ||
                "Let's turn your ideas into reality with cutting-edge technology and innovative solutions."}
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-3 sm:gap-4">
              {(
                ctaData.buttons || [
                  { text: "Schedule Call", icon: "mdi:phone", type: "primary" },
                  {
                    text: "View Portfolio",
                    icon: "mdi:folder",
                    type: "secondary",
                  },
                ]
              ).map((button, index) => (
                <motion.button
                  key={button.text}
                  onClick={() => {
                    if (button.text === "Schedule Meeting") {
                      window.open(
                        "https://calendly.com/d/cr23-mcz-n59/technical-consultation?share_attribution=customize_once_and_share",
                        "_blank"
                      );
                    } else {
                      window.open(
                        "https://calendar.google.com/calendar",
                        "_blank"
                      );
                    }
                  }}
                  className={`px-4 sm:px-6 py-2.5 sm:py-3 font-mono rounded-lg sm:rounded-xl transition-all duration-300 text-sm sm:text-base ${
                    button.type === "primary"
                      ? "bg-slate-800 hover:bg-slate-700 text-white border border-white/10 hover:border-cyan-400/40"
                      : "border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10"
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="flex items-center justify-center gap-1.5 sm:gap-2">
                    <Icon icon={button.icon} className="text-base sm:text-lg" />
                    {button.text}
                  </span>
                </motion.button>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
