import React, { useState } from "react";
import "./style.css";
import { VscGrabber, VscClose } from "react-icons/vsc";
import { Link } from "react-router-dom";
import { logotext, socialprofils } from "../content_option";
import { motion, AnimatePresence } from "framer-motion";

const Headermain = () => {
  const [isActive, setActive] = useState(false);

  const handleToggle = () => {
    setActive(!isActive);
    document.body.classList.toggle("ovhidden");
  };

  const menuVariants = {
    closed: {
      opacity: 0,
      y: "-100%",
      transition: {
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1], // Custom easing (approx easeOutQuint)
        when: "afterChildren"
      }
    },
    open: {
      opacity: 1,
      y: "0%",
      transition: {
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1],
        when: "beforeChildren",
        staggerChildren: 0.1
      }
    }
  };

  const linkVariants = {
    closed: { y: 30, opacity: 0 },
    open: { y: 0, opacity: 1 }
  };

  return (
    <>
      <header className="fixed-top site__header">
        <div className="d-flex align-items-center justify-content-between w-100 px-4 py-3">
          {/* Brand / Logo */}
          <Link className="navbar-brand nav_ac site-title-modern" to="/">
            {logotext}
          </Link>

          {/* Toggle Button */}
          <div className="d-flex align-items-center">
            <button
              className="menu__button nav_ac"
              onClick={handleToggle}
              style={{ zIndex: 1001, background: 'none', border: 'none', fontSize: '2rem', cursor: 'pointer', color: 'var(--text-color)' }}
            >
              {!isActive ? <VscGrabber /> : <VscClose />}
            </button>
          </div>
        </div>

        {/* Cinematic Overlay Menu */}
        <AnimatePresence>
          {isActive && (
            <motion.div
              className="menu__overlay modern-glass-menu"
              variants={menuVariants}
              initial="closed"
              animate="open"
              exit="closed"
            >
              <ul className="the_menu text-center">
                <motion.li variants={linkVariants} className="menu_item my-4">
                  <Link onClick={handleToggle} to="/" className="menu-link-animated" data-text="Home">Home</Link>
                </motion.li>
                <motion.li variants={linkVariants} className="menu_item my-4">
                  <Link onClick={handleToggle} to="/portfolio" className="menu-link-animated" data-text="Portfolio">Portfolio</Link>
                </motion.li>
                <motion.li variants={linkVariants} className="menu_item my-4">
                  <Link onClick={handleToggle} to="/about" className="menu-link-animated" data-text="About">About</Link>
                </motion.li>
                <motion.li variants={linkVariants} className="menu_item my-4">
                  <Link onClick={handleToggle} to="/team" className="menu-link-animated" data-text="Team">Team</Link>
                </motion.li>
                <motion.li variants={linkVariants} className="menu_item my-4">
                  <Link onClick={handleToggle} to="/contact" className="menu-link-animated" data-text="Contact">Contact</Link>
                </motion.li>
              </ul>

              <motion.div variants={linkVariants} className="menu_footer mt-5 d-flex gap-4">
                <a href={socialprofils.github} target="_blank" rel="noreferrer" className="text-muted small">Github</a>
                <a href={socialprofils.linkedin} target="_blank" rel="noreferrer" className="text-muted small">LinkedIn</a>
                {/* Add more as needed */}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};

export default Headermain;
