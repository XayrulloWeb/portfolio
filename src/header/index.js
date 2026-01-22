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
          <Link className="navbar-brand nav_ac" to="/" style={{ fontSize: '1.5rem', fontWeight: 'bold', zIndex: 1001 }}>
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
              className="menu__overlay"
              variants={menuVariants}
              initial="closed"
              animate="open"
              exit="closed"
              style={{
                position: 'fixed',
                top: 0,
                left: 0,
                width: '100%',
                height: '100vh',
                background: 'var(--bg-color)',
                zIndex: 1000,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                overflow: 'hidden'
              }}
            >
              <ul className="the_menu text-center">
                <motion.li variants={linkVariants} className="menu_item my-4">
                  <Link onClick={handleToggle} to="/" className="display-3 font-weight-bold" style={{ textTransform: 'uppercase' }}>Home</Link>
                </motion.li>
                <motion.li variants={linkVariants} className="menu_item my-4">
                  <Link onClick={handleToggle} to="/portfolio" className="display-3 font-weight-bold" style={{ textTransform: 'uppercase' }}>Portfolio</Link>
                </motion.li>
                <motion.li variants={linkVariants} className="menu_item my-4">
                  <Link onClick={handleToggle} to="/about" className="display-3 font-weight-bold" style={{ textTransform: 'uppercase' }}>About</Link>
                </motion.li>
                <motion.li variants={linkVariants} className="menu_item my-4">
                  <Link onClick={handleToggle} to="/team" className="display-3 font-weight-bold" style={{ textTransform: 'uppercase' }}>Team</Link>
                </motion.li>
                <motion.li variants={linkVariants} className="menu_item my-4">
                  <Link onClick={handleToggle} to="/contact" className="display-3 font-weight-bold" style={{ textTransform: 'uppercase' }}>Contact</Link>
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
