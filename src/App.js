import { AnimatePresence } from "framer-motion";
import { lazy, Suspense } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import AppFooter from "./components/shared/AppFooter";
import AppHeader from "./components/shared/AppHeader";
import "./css/App.css";
import UseScrollToTop from "./hooks/useScrollToTop";
import ProjectTrevo from "./pages/ProjectTrevo.jsx";
import ProjectModelo from "./pages/ProjectModelo.jsx";
import ProjectPOC from "./pages/ProjectPOC.jsx";
import ProjectCalender from "./pages/ProjectCalender.jsx";
const About = lazy(() => import("./pages/AboutMe"));
const Contact = lazy(() => import("./pages/Contact.jsx"));
const Home = lazy(() => import("./pages/Home"));
const Projects = lazy(() => import("./pages/Projects"));
const ProjectSingle = lazy(() => import("./pages/ProjectSingle.jsx"));
const ProjectSelfCheckout = lazy(() =>
  import("./pages/ProjectSelfCheckout.jsx")
);
const ProjectChallenge = lazy(() => import("./pages/ProjectChallenge.jsx"));
const ProjectCT = lazy(() => import("./pages/ProjectCT.jsx"));

function App() {
  return (
    <AnimatePresence>
      <div className=" bg-secondary-light dark:bg-primary-dark transition duration-300">
        <Router>
          <ScrollToTop />
          <AppHeader />
          <Suspense fallback={""}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="projects" element={<Projects />} />
              <Route path="projects/seed-gov-mg" element={<ProjectSingle />} />
              <Route
                path="projects/igc-ufmg"
                element={<ProjectSelfCheckout />}
              />
              <Route
                path="projects/challenge-alura"
                element={<ProjectChallenge />}
              />
              <Route path="projects/cryptotracker" element={<ProjectCT />} />
              <Route path="projects/trevo-digital" element={<ProjectTrevo />} />
              <Route path="projects/case-modelo" element={<ProjectModelo />} />
              <Route
                path="projects/painel-de-monitoramento"
                element={<ProjectPOC />}
              />
              <Route
                path="projects/calender"
                element={<ProjectCalender />}
              />
              <Route path="about" element={<About />} />
              <Route path="contact" element={<Contact />} />
            </Routes>
          </Suspense>
          <AppFooter />
        </Router>
        <UseScrollToTop />
      </div>
    </AnimatePresence>
  );
}

export default App;
