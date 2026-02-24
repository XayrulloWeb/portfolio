import React from "react";
import "./style.css";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { useParams, Link } from "react-router-dom";
import { team, meta } from "../../content_option";
import { motion } from "framer-motion";

export const TeamDetail = () => {
    const { id } = useParams();
    const memberIndex = parseInt(id);
    const member = team[memberIndex];

    if (!member) {
        return <div className="team-detail-page">Member not found</div>;
    }

    return (
        <HelmetProvider>
            <div className="team-detail-page">
                <Helmet>
                    <meta charSet="utf-8" />
                    <title>{member.name} | {meta.title}</title>
                    <meta name="description" content={member.bio} />
                </Helmet>

                <div className="detail-container">
                    <div className="detail-header">
                        <Link to="/team" className="back-link">← Back to Team</Link>
                    </div>

                    <div className="detail-content">
                        {/* Left Column: Photo & Stats */}
                        <div className="detail-left">
                            <motion.div
                                className="detail-photo-wrapper"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6 }}
                            >
                                <img src={member.photo} alt={member.name} className="detail-photo" />
                            </motion.div>

                            <div className="detail-stats">
                                <div className="stat-item">
                                    <span className="stat-label">Role</span>
                                    <span className="stat-value">{member.role}</span>
                                </div>
                                {/* Add more stats if available in data */}
                            </div>

                            <div className="detail-socials">
                                {member.socials && Object.entries(member.socials).map(([platform, link]) => (
                                    <a key={platform} href={link} target="_blank" rel="noopener noreferrer" className="social-link">
                                        {platform}
                                    </a>
                                ))}
                            </div>
                        </div>

                        {/* Right Column: Info & Timeline */}
                        <div className="detail-right">
                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.6, delay: 0.2 }}
                            >
                                <h1 className="detail-name">{member.name}</h1>
                                <h2 className="detail-role">{member.role}</h2>
                                <p className="detail-bio">{member.bio}</p>

                                <div className="detail-section">
                                    <h3>Expertise</h3>
                                    <div className="detail-skills">
                                        {member.skills.map((skill, i) => (
                                            <span key={i} className="detail-skill-tag">{skill}</span>
                                        ))}
                                    </div>
                                </div>

                                {member.portfolioProjects && (
                                    <div className="detail-section">
                                        <h3>Portfolio Projects</h3>
                                        <div className="detail-skills">
                                            {member.portfolioProjects.map((proj, i) => (
                                                <Link
                                                    to={`/portfolio`}
                                                    key={i}
                                                    className="detail-skill-tag project-highlight"
                                                    style={{ textDecoration: 'none' }}
                                                >
                                                    {proj}
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                )}

                                <div className="detail-section">
                                    <h3>Experience</h3>
                                    <div className="detail-timeline">
                                        {member.experience.map((exp, i) => (
                                            <div key={i} className="timeline-entry">
                                                <div className="timeline-dot"></div>
                                                <div className="timeline-content">
                                                    <span className="timeline-year">{exp.years}</span>
                                                    <h4>{exp.role}</h4>
                                                    <span className="timeline-company">{exp.company}</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </div>
        </HelmetProvider>
    );
};
