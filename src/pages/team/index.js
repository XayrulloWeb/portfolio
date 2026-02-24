import React from "react";
import "./style.css";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { team, meta } from "../../content_option";
import { Link } from "react-router-dom";

export const Team = () => {
    return (
        <HelmetProvider>
            <div className="team-page">
                <Helmet>
                    <meta charSet="utf-8" />
                    <title>Team | {meta.title}</title>
                    <meta name="description" content="Meet our team" />
                </Helmet>

                {/* Hero Section */}
                <section className="team-hero">
                    <h1 className="team-main-title">MEET THE TEAM</h1>
                    <p className="team-subtitle">Click on a team member to view full profile</p>
                </section>

                {/* Team Grid */}
                <section className="team-grid-section">
                    <div className="team-grid">
                        {team.map((member, i) => (
                            <Link to={`/team/${i}`} className="team-card-link" key={i}>
                                <div className="team-card-wrapper">
                                    <div className="card-compact">
                                        <div className="compact-photo">
                                            <img src={member.photo} alt={member.name} />
                                            <div className="photo-overlay">
                                                <span className="click-hint">View Profile</span>
                                            </div>
                                        </div>
                                        <div className="compact-info">
                                            <h2 className="member-name">{member.name}</h2>
                                            <span className="member-role">{member.role}</span>
                                            {member.portfolioProjects && (
                                                <div className="member-projects">
                                                    {member.portfolioProjects.map((proj, idx) => (
                                                        <span key={idx} className="project-tag">{proj}</span>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </section>
            </div>
        </HelmetProvider>
    );
};
