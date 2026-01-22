import React from "react";
import "./style.css";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { dataabout, meta, companyInfo, services } from "../../content_option";

export const About = () => {
  return (
    <HelmetProvider>
      <div className="about-company-page">
        <Helmet>
          <meta charSet="utf-8" />
          <title>About | {meta.title}</title>
          <meta name="description" content={meta.description} />
        </Helmet>

        {/* Hero Section */}
        <section className="about-hero">
          <div className="hero-content">
            <h1 className="about-main-title">XONTEAM</h1>
            <p className="about-tagline">{dataabout.aboutme}</p>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="mission-vision-section">
          <div className="mission-vision-grid">
            <div className="mission-block">
              <h3>OUR MISSION</h3>
              <p>{companyInfo.mission}</p>
            </div>
            <div className="vision-block">
              <h3>OUR VISION</h3>
              <p>{companyInfo.vision}</p>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="values-section">
          <h2 className="section-title">CORE VALUES</h2>
          <div className="values-grid">
            {companyInfo.values.map((value, i) => (
              <div className="value-card" key={i}>
                <span className="value-number">0{i + 1}</span>
                <h3>{value.title}</h3>
                <p>{value.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Achievements */}
        <section className="achievements-section">
          <h2 className="section-title">ACHIEVEMENTS</h2>
          <div className="achievements-grid">
            {companyInfo.achievements.map((achievement, i) => (
              <div className="achievement-item" key={i}>
                <div className="achievement-number">{achievement.number}</div>
                <div className="achievement-label">{achievement.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* Services */}
        <section className="services-section">
          <h2 className="section-title">OUR SERVICES</h2>
          <div className="services-grid">
            {services.map((service, i) => (
              <div className="service-card" key={i}>
                <span className="service-index">0{i + 1}</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </HelmetProvider>
  );
};
