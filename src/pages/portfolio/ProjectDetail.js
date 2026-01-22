import React from "react";
import { useParams, Link } from "react-router-dom";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { dataportfolio, meta } from "../../content_option";
import { motion } from "framer-motion";
import { DeviceFrameset } from 'react-device-frameset';
import 'react-device-frameset/styles/marvel-devices.min.css';
import "./projectDetail.css";

export const ProjectDetail = () => {
    const { slug } = useParams();

    const project = dataportfolio.find(
        (p) => p.title.toLowerCase().replace(/\s+/g, '-') === slug
    );

    if (!project) {
        return (
            <div className="project-detail-container">
                <h1>Project not found</h1>
                <Link to="/portfolio">← Back to Portfolio</Link>
            </div>
        );
    }

    // Determine device based on category
    const getDeviceConfig = () => {
        switch (project.category) {
            case "Mobile":
                return { device: "iPhone X", color: "black" };
            case "IoT":
                return { device: "MacBook Pro", color: "silver" };
            default:
                return { device: "MacBook Pro", color: "silver" };
        }
    };

    const deviceConfig = getDeviceConfig();

    return (
        <HelmetProvider>
            <div className="project-detail-container">
                <Helmet>
                    <meta charSet="utf-8" />
                    <title>{project.title} | {meta.title}</title>
                    <meta name="description" content={project.description} />
                </Helmet>

                {/* Back Button */}
                <motion.div
                    className="back-nav"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                >
                    <Link to="/portfolio" className="back-link">← Back</Link>
                </motion.div>

                {/* Hero Section */}
                <motion.div
                    className="project-hero"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1 }}
                >
                    <div className="hero-content">
                        <motion.h1
                            className="project-title"
                            initial={{ y: 50, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.5, duration: 0.8 }}
                        >
                            {project.title}
                        </motion.h1>
                        <motion.div
                            className="project-meta"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.7 }}
                        >
                            <div className="meta-item">
                                <span className="meta-label">Year</span>
                                <span className="meta-value">{project.year}</span>
                            </div>
                            <div className="meta-item">
                                <span className="meta-label">Duration</span>
                                <span className="meta-value">{project.duration}</span>
                            </div>
                            <div className="meta-item">
                                <span className="meta-label">Role</span>
                                <span className="meta-value">{project.role}</span>
                            </div>
                        </motion.div>
                    </div>
                </motion.div>

                {/* Device Mockup */}
                <motion.div
                    className="project-image device-wrapper"
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.9, duration: 0.8 }}
                >
                    <DeviceFrameset device={deviceConfig.device} color={deviceConfig.color}>
                        <img
                            src={project.img}
                            alt={project.title}
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                    </DeviceFrameset>
                </motion.div>

                {/* Project Details */}
                <div className="project-details">
                    {/* Overview */}
                    <section className="detail-section">
                        <h2 className="section-title">Overview</h2>
                        <p className="section-text">{project.overview}</p>
                    </section>

                    {/* Team & Tech Grid */}
                    <div className="info-grid">
                        <section className="detail-section">
                            <h2 className="section-title">Team</h2>
                            <ul className="info-list">
                                {project.team.map((member, i) => (
                                    <li key={i}>{member}</li>
                                ))}
                            </ul>
                        </section>

                        <section className="detail-section">
                            <h2 className="section-title">Technologies</h2>
                            <div className="tech-stack">
                                {project.technologies.map((tech, i) => (
                                    <span key={i} className="tech-badge">{tech}</span>
                                ))}
                            </div>
                        </section>
                    </div>

                    {/* Challenge */}
                    <section className="detail-section highlight-section">
                        <h2 className="section-title">The Challenge</h2>
                        <p className="section-text">{project.challenge}</p>
                    </section>

                    {/* Solution */}
                    <section className="detail-section">
                        <h2 className="section-title">Our Solution</h2>
                        <p className="section-text">{project.solution}</p>
                    </section>

                    {/* Results */}
                    <section className="detail-section results-section">
                        <h2 className="section-title">Results</h2>
                        <div className="results-grid">
                            {project.results.map((result, i) => (
                                <div key={i} className="result-card">
                                    <div className="result-number">0{i + 1}</div>
                                    <div className="result-text">{result}</div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* CTA */}
                    {project.link && project.link !== "#" && (
                        <div className="cta-section">
                            <a
                                href={project.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="view-live-btn"
                            >
                                View Live Project →
                            </a>
                        </div>
                    )}
                </div>

                {/* Next Project */}
                <div className="next-project-nav">
                    <Link to="/portfolio" className="back-to-all">
                        ← All Projects
                    </Link>
                </div>
            </div>
        </HelmetProvider>
    );
};
