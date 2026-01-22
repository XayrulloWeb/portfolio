import React, { useState } from "react";
import "./style.css";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { dataportfolio, meta } from "../../content_option";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";

export const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  // Get unique categories
  const categories = ["All", ...new Set(dataportfolio.map(p => p.category))];

  // Filter projects
  const filteredProjects = activeFilter === "All"
    ? dataportfolio
    : dataportfolio.filter(p => p.category === activeFilter);

  return (
    <HelmetProvider>
      <div className="portfolio-container">
        <Helmet>
          <meta charSet="utf-8" />
          <title> Selected Works | {meta.title} </title>
          <meta name="description" content={meta.description} />
        </Helmet>

        <div className="portfolio-content">
          <motion.div
            className="section-header mb-5"
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h1 className="display-1" style={{ fontFamily: 'Marcellus', fontWeight: 900, textTransform: 'uppercase' }}>Selected Works</h1>
            <p className="text-muted" style={{ letterSpacing: '4px', textTransform: 'uppercase', fontSize: '0.8rem' }}>
              {filteredProjects.length} {activeFilter !== "All" ? activeFilter : ""} {filteredProjects.length === 1 ? "Case" : "Cases"}
            </p>
          </motion.div>

          {/* Filter Buttons */}
          <motion.div
            className="filter-controls"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            {categories.map((category) => (
              <button
                key={category}
                className={`filter-btn ${activeFilter === category ? 'active' : ''}`}
                onClick={() => setActiveFilter(category)}
              >
                {category}
              </button>
            ))}
          </motion.div>

          {/* Project List */}
          <div className="project-list">
            <AnimatePresence mode="wait">
              {filteredProjects.map((data, i) => (
                <motion.div
                  key={data.title}
                  className="project-item"
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 50 }}
                  transition={{ delay: i * 0.05, duration: 0.5 }}
                  layout
                >
                  <Link to={`/portfolio/${data.title.toLowerCase().replace(/\s+/g, '-')}`} className="project-link">
                    <span className="project-number">0{dataportfolio.indexOf(data) + 1}</span>
                    <span className="project-name">{data.title}</span>
                    <span className="project-cat">{data.category} • {data.tag1}</span>
                  </Link>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </HelmetProvider>
  );
};
