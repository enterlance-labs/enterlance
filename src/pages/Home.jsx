import { useState } from "react";
import {
  ArrowUpRight,
  Globe,
  LayoutGrid,
  List,
  Pause,
  Play,
} from "lucide-react";
import {
  AnimatePresence,
  motion,
  MotionConfig,
  useReducedMotion,
} from "motion/react";
import logo from "../assets/images/enterlancecom.svg";
import { HoleBackground } from "@/components/animate-ui/components/backgrounds/hole";
import Folder from "@/components/Folder";
import Details from "@/components/Details";
import { projects } from "../projects";
import "./home.css";

const views = [
  { name: "Grid", icon: LayoutGrid },
  { name: "List", icon: List },
];

function Introduction({ onInfo, obscured }) {
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  return (
    <header className="intro">
      <div className="intro-copy">
        <h1>
          <img alt="Enterlance" className="wordmark" src={logo} />
        </h1>
        <p>
          We build websites, apps and open‑source tools.{" "}
          <span>Exploring design and code since 2023.</span>
        </p>
        <nav aria-label="Social">
          <a href="https://t.me/enterlance">
            Telegram <ArrowUpRight aria-hidden="true" />
          </a>
          <a href="https://t.me/vlascut">
            Contact us <ArrowUpRight aria-hidden="true" />
          </a>
        </nav>
      </div>
      <HoleBackground paused={paused || reduced || obscured} />
      <div className="intro-footer">
        <span>© 2026 Vlas Kolbasko</span>
        <button onClick={onInfo} aria-haspopup="dialog">
          <Globe size={16} aria-hidden="true" /> Domain Whois
        </button>
        {!reduced && (
          <button
            className="playback"
            aria-label={paused ? "Play animation" : "Pause animation"}
            onClick={() => setPaused(!paused)}
          >
            {paused ? (
              <Play size={14} fill="currentColor" />
            ) : (
              <Pause size={14} fill="currentColor" />
            )}
          </button>
        )}
      </div>
    </header>
  );
}

export default function Home() {
  const [view, setView] = useState("Grid");
  const [selection, setSelection] = useState(null);

  function open(event, project) {
    // Safari doesn't always focus a tapped button before the native dialog opens.
    event.currentTarget.focus({ preventScroll: true });
    setSelection({ project, trigger: event.currentTarget });
  }

  return (
    <MotionConfig
      reducedMotion="user"
      transition={{ type: "spring", stiffness: 390, damping: 34 }}
    >
      <div
        className="home"
        data-blurred={!!selection}
        onPointerDownCapture={(event) => {
          event.currentTarget.dataset.pointer = "";
        }}
        onKeyDownCapture={(event) => {
          delete event.currentTarget.dataset.pointer;
        }}
      >
        <Introduction onInfo={open} obscured={!!selection} />
        <main className="portfolio">
          <div className="portfolio-header">
            <h2>
              Projects<sup>{projects.length}</sup>
            </h2>
            <div className="view-switch" role="group" aria-label="Project view">
              {views.map(({ name, icon: Icon }) => (
                <button
                  key={name}
                  aria-label={name + " view"}
                  aria-pressed={name === view}
                  onClick={() => setView(name)}
                >
                  {name === view && <motion.span layoutId="view" />}
                  <Icon aria-hidden="true" size={18} strokeWidth={2.2} />
                </button>
              ))}
            </div>
          </div>
          <ul className="projects" data-view={view}>
            {projects.map((project) => (
              <li key={project.id}>
                <motion.button
                  className="project"
                  onClick={(event) => open(event, project)}
                  aria-haspopup="dialog"
                  aria-expanded={selection?.project === project}
                  whileTap={{ scale: 0.96 }}
                >
                  <Folder project={project} />
                  <motion.span layout="position" className="project-name">
                    {project.name}
                  </motion.span>
                  <motion.span layout="position" className="project-category">
                    {project.category}
                  </motion.span>
                  {view === "List" && (
                    <ArrowUpRight
                      className="project-arrow"
                      size={19}
                      aria-hidden="true"
                    />
                  )}
                </motion.button>
              </li>
            ))}
          </ul>
        </main>
      </div>
      <AnimatePresence>
        {selection && (
          <Details {...selection} onClose={() => setSelection(null)} />
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
