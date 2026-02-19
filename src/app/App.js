// App.js
import React, { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import {
  BrowserRouter as Router,
  useLocation,
} from "react-router-dom";
import withRouter from "../hooks/withRouter"; // Keep if ScrollToTop needs it
import AppRoutes from "./routes";             // Your routing component
import Headermain from "../header";
import AnimatedCursor from "../hooks/AnimatedCursor";
import Loader from "../components/Loader";
import { AnimatePresence } from "framer-motion";
import Aurora from "../back/Aurora/Aurora";
import "./App.css";

function _ScrollToTop(props) {
  const { pathname } = useLocation();
  useEffect(() => {
    const timer = setTimeout(() => {
      window.scrollTo(0, 0);
    }, 100);
    return () => clearTimeout(timer);
  }, [pathname]);
  return props.children;
}

const ScrollToTop = withRouter(_ScrollToTop);

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <Router basename={process.env.PUBLIC_URL}>
      <div className="cursor__dot">
        <AnimatedCursor
          innerSize={15}
          outerSize={15}
          color="255, 255 ,255"
          outerAlpha={0.4}
          innerScale={0.7}
          outerScale={2.5}
        />
      </div>

      <AnimatePresence mode="wait">
        {loading ? (
          <Loader key="loader" onComplete={() => setLoading(false)} />
        ) : (
          <div key="content" className="app-content-wrapper">
            <ScrollToTop>
              <Headermain />
              <div className="global-aurora-container">
                <Aurora colorStops={["#00d8ff", "#7cff67", "#00d8ff"]} amplitude={1.0} />
              </div>
              <AppRoutes />
            </ScrollToTop>
          </div>
        )}
      </AnimatePresence>
    </Router>
  );
}