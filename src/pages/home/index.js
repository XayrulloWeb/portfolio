import React, { Suspense, useState } from "react";
import "./style.css";
import { Helmet, HelmetProvider } from "react-helmet-async";
import { introdata, meta } from "../../content_option";
import { motion } from 'framer-motion';
import Spline from '@splinetool/react-spline';

export const Home = () => {
  const [splineLoaded, setSplineLoaded] = useState(false);

  const onSplineLoad = () => {
    setSplineLoaded(true);
  };

  return (
    <HelmetProvider>
      <section id="home" className="home">
        <Helmet>
          <meta charSet="utf-8" />
          <title> {meta.title} </title>
          <meta name="description" content={meta.description} />
        </Helmet>

        <div className="intro_sec d-flex align-items-end justify-content-center w-100 vh-100 position-relative">
          {/* Layer 2: Spline 3D Model (Layer 1 is now Global Aurora) */}
          <div className={`spline-background ${splineLoaded ? 'loaded' : ''}`}>
            <Suspense fallback={<div className="spline-loader">Loading 3D...</div>}>
              <Spline
                scene="https://prod.spline.design/vynQVep9giQPqQfa/scene.splinecode"
                onLoad={onSplineLoad}
              />
            </Suspense>
          </div>

          {/* Content - Bottom */}
          <div className="text-center position-relative hero-content">
            <motion.h1
              initial={{ scale: 0.8, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="hero-title"
            >
              {introdata.title}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 1 }}
              className="hero-subtitle"
            >
              WE BUILD THE FUTURE
            </motion.p>
          </div>
        </div>
      </section>
    </HelmetProvider>
  );
};
