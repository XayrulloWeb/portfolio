import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Loader = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        // Random increment for glitchy feel
        const increment = Math.floor(Math.random() * 10) + 1;
        return Math.min(prev + increment, 100);
      });
    }, 150); // Speed of update

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (progress === 100) {
      setTimeout(() => {
        if (onComplete) onComplete();
      }, 1000); // Wait a bit at 100% before exiting
    }
  }, [progress, onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -50 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        backgroundColor: "#050505",
        color: "#fff",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 99999,
      }}
    >
      <div style={{ textAlign: "center", position: 'relative' }}>
        {/* Main Counter */}
        <motion.h1
          style={{
            fontSize: "10rem",
            fontFamily: "'Marcellus', serif",
            fontWeight: "900",
            lineHeight: 1,
            margin: 0,
            color: progress === 100 ? "#ffffff" : "rgba(255,255,255,0.8)",
            mixBlendMode: 'difference'
          }}
          animate={{
            opacity: [0.8, 1, 0.8],
            skewX: [0, 2, -2, 0],
          }}
          transition={{ duration: 0.2, repeat: Infinity }}
        >
          {progress}%
        </motion.h1>

        {/* Subtext info */}
        <motion.p
          style={{
            fontFamily: "monospace",
            letterSpacing: "5px",
            fontSize: "0.8rem",
            marginTop: "1rem",
            color: "rgba(255,255,255,0.5)",
            textTransform: "uppercase"
          }}
        >
          {progress < 100 ? "System Initializing..." : "Access Granted"}
        </motion.p>

        {/* Decorative lines */}
        <motion.div
          style={{
            position: 'absolute',
            bottom: '-20px',
            left: 0,
            height: '2px',
            background: '#fff',
            width: '100%'
          }}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: progress / 100 }}
          transition={{ type: 'spring' }}
        />

      </div>
    </motion.div>
  );
};

export default Loader;
