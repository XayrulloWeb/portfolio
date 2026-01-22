import React, { useState, useRef, Suspense } from "react";
import * as emailjs from "emailjs-com";
import "./style.css";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { meta, contactConfig } from "../../content_option";
import { motion } from "framer-motion";
import Spline from '@splinetool/react-spline';

export const ContactUs = () => {
  const [formData, setFormdata] = useState({
    email: "",
    name: "",
    message: "",
    loading: false,
    show: false,
    alertmessage: "",
    variant: "",
  });

  const [focusedField, setFocusedField] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormdata((prev) => ({ ...prev, loading: true }));

    const templateParams = {
      from_name: formData.email,
      user_name: formData.name,
      to_name: contactConfig.YOUR_EMAIL,
      message: formData.message,
    };

    emailjs
      .send(
        contactConfig.YOUR_SERVICE_ID,
        contactConfig.YOUR_TEMPLATE_ID,
        templateParams,
        contactConfig.YOUR_USER_ID
      )
      .then(
        () => {
          setFormdata({
            email: "",
            name: "",
            message: "",
            loading: false,
            alertmessage: "Message sent!",
            variant: "success",
            show: true,
          });
          setTimeout(() => setFormdata(prev => ({ ...prev, show: false })), 3000);
        },
        (error) => {
          setFormdata((prev) => ({
            ...prev,
            loading: false,
            alertmessage: "Failed to send",
            variant: "error",
            show: true,
          }));
        }
      );
  };

  const handleChange = (e) => {
    setFormdata({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <HelmetProvider>
      <div className="masterpiece-contact">
        <Helmet>
          <meta charSet="utf-8" />
          <title>Contact | {meta.title}</title>
          <meta name="description" content={meta.description} />
        </Helmet>

        {/* Alert Notification */}
        {formData.show && (
          <motion.div
            className={`toast-notification ${formData.variant}`}
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -100, opacity: 0 }}
          >
            {formData.alertmessage}
          </motion.div>
        )}

        <div className="contact-wrapper">
          {/* Left Side - Big Typography */}
          <motion.div
            className="contact-left"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="contact-hero-text">
              <motion.h1
                className="hero-line"
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.8 }}
              >
                LET'S
              </motion.h1>
              <motion.h1
                className="hero-line"
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.8 }}
              >
                CREATE
              </motion.h1>
              <motion.h1
                className="hero-line gradient-text"
                initial={{ y: 100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.8 }}
              >
                TOGETHER
              </motion.h1>
            </div>

            <motion.div
              className="contact-details"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.8 }}
            >
              <div className="detail-item">
                <span className="detail-label">Email</span>
                <a href={`mailto:${contactConfig.YOUR_EMAIL}`}>
                  {contactConfig.YOUR_EMAIL}
                </a>
              </div>
              {contactConfig.YOUR_FONE && (
                <div className="detail-item">
                  <span className="detail-label">Phone</span>
                  <span>{contactConfig.YOUR_FONE}</span>
                </div>
              )}
              <div className="detail-item">
                <span className="detail-label">Based in</span>
                <span>Tashkent, UZ</span>
              </div>
            </motion.div>

            {/* 3D Robot - Bottom of Left Column */}
            <motion.div
              className="contact-3d-wrapper"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 0.8 }}
            >
              <Suspense fallback={null}>
                <Spline scene="https://prod.spline.design/gmZkpTHu1GCVOp9F/scene.splinecode" />
              </Suspense>
            </motion.div>
          </motion.div>

          {/* Right Side - Form */}
          <motion.div
            className="contact-right"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
          >
            <form onSubmit={handleSubmit} className="masterpiece-form">
              <div className="form-fields">
                <div className="field-wrapper">
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('name')}
                    onBlur={() => setFocusedField(null)}
                    required
                    className={focusedField === 'name' || formData.name ? 'has-value' : ''}
                  />
                  <label>Your Name</label>
                  <div className="field-line"></div>
                </div>

                <div className="field-wrapper">
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('email')}
                    onBlur={() => setFocusedField(null)}
                    required
                    className={focusedField === 'email' || formData.email ? 'has-value' : ''}
                  />
                  <label>Email Address</label>
                  <div className="field-line"></div>
                </div>

                <div className="field-wrapper">
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('message')}
                    onBlur={() => setFocusedField(null)}
                    required
                    rows="1"
                    className={focusedField === 'message' || formData.message ? 'has-value' : ''}
                  />
                  <label>Your Message</label>
                  <div className="field-line"></div>
                </div>
              </div>

              <motion.button
                type="submit"
                className="send-button"
                disabled={formData.loading}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="button-text">
                  {formData.loading ? 'Sending...' : 'Send Message'}
                </span>
                <span className="button-icon">→</span>
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </HelmetProvider>
  );
};
