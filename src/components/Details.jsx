import { useLayoutEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useAnimate,
  useDragControls,
  useMotionValue,
  usePresence,
  useReducedMotion,
  useTransform,
} from "motion/react";
import { ArrowUpRight, Globe, LockKeyhole, X } from "lucide-react";
import { ProjectMark } from "./Folder";
import "./details.css";

const whois = [
  ["Registered domain", "ENTERLANCE.COM"],
  ["Created", "13 September 2023"],
  ["Expires", "13 September 2028"],
  ["Registry domain ID", "2813449722_DOMAIN_COM-VRSN"],
  ["Registrar WHOIS", "whois.cloudflare.com"],
  ["Registrar", "Cloudflare, Inc."],
  ["Registrar IANA ID", "1910"],
];

function Preview({ project }) {
  const [index, setIndex] = useState(0);
  const images = project.previews;
  if (!images) {
    return (
      <span aria-hidden="true" className="preview-mark">
        <ProjectMark id={project.id} />
      </span>
    );
  }

  return (
    <>
      <AnimatePresence initial={false}>
        <motion.img
          key={index}
          src={images[index].src}
          alt={images[index].alt}
          draggable={false}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
        />
      </AnimatePresence>
      {images.length > 1 && (
        <div className="preview-picker" role="group" aria-label="Screenshots">
          {images.map(({ src, alt }, i) => (
            <button
              key={src}
              aria-pressed={i === index}
              aria-label={alt}
              onClick={() => setIndex(i)}
            />
          ))}
        </div>
      )}
    </>
  );
}

function ProjectInfo({ project }) {
  return (
    <>
      <p className="detail-category">{project.category}</p>
      <h2 id="detail-title">{project.name}</h2>
      <p className="detail-description">{project.description}</p>
      <ul className="project-links">
        {project.links.map(({ href, label, private: restricted }) => (
          <li key={label}>
            {href ? (
              <a href={href} target="_blank" rel="noopener noreferrer">
                {label}
                {restricted ? (
                  <LockKeyhole size={16} />
                ) : (
                  <ArrowUpRight size={19} />
                )}
              </a>
            ) : (
              <span>
                {label} <small>Archived</small>
              </span>
            )}
          </li>
        ))}
      </ul>
    </>
  );
}

function DomainInfo() {
  return (
    <>
      <Globe className="mb-5" size={28} />
      <h2 id="detail-title">Domain Whois</h2>
      <dl className="whois">
        {whois.map(([key, value]) => (
          <div key={key}>
            <dt>{key}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}

export default function Details({ project, trigger, onClose }) {
  const dialog = useRef(null);
  const [card, animate] = useAnimate();
  const [present, safeToRemove] = usePresence();
  const controls = useDragControls();
  const reduced = useReducedMotion();
  // Keep the emblem square while the landscape folder expands into a portrait card.
  const scaleX = useMotionValue(1);
  const scaleY = useMotionValue(1);
  const markScale = useTransform(() => scaleX.get() / scaleY.get());

  useLayoutEffect(() => {
    const element = dialog.current;
    element.setAttribute("autofocus", "");
    element.showModal();
    return () => element.close();
  }, []);

  useLayoutEffect(() => {
    // Measure after showModal so the card has its final size, even on a short screen.
    const element = card.current;
    const origin = trigger.querySelector(".folder-cover") ?? trigger;
    const rect = origin.getBoundingClientRect();
    const transform = {
      x: rect.left + rect.width / 2 - window.innerWidth / 2,
      y: rect.top + rect.height / 2 - window.innerHeight / 2,
      scaleX: rect.width / element.offsetWidth,
      scaleY: rect.height / element.offsetHeight,
    };

    if (reduced) {
      const fade = animate(
        element,
        { opacity: present ? [0, 1] : 0 },
        { duration: 0.14 },
      );
      if (!present) fade.then(safeToRemove);
    } else if (present) {
      animate(
        element,
        {
          x: [transform.x, 0],
          y: [transform.y, 0],
          scaleX: [transform.scaleX, 1],
          scaleY: [transform.scaleY, 1],
          opacity: [project ? 1 : 0, 1],
        },
        { type: "spring", stiffness: 305, damping: 31 },
      );
    } else {
      animate(
        element,
        { ...transform, opacity: project ? 1 : 0 },
        {
          duration: 0.32,
          ease: [0.4, 0, 0.15, 1],
        },
      ).then(safeToRemove);
    }
  }, [animate, card, present, project, reduced, safeToRemove, trigger]);

  return (
    <>
      <motion.div
        className="backdrop"
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: reduced ? 0.14 : 0.28 }}
      />
      <dialog
        ref={dialog}
        className="overlay"
        aria-labelledby="detail-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) onClose();
        }}
        onCancel={(event) => {
          event.preventDefault();
          onClose();
        }}
      >
        <motion.div
          ref={card}
          className="detail-card"
          data-project={project?.id}
          style={{ scaleX, scaleY }}
        >
          <motion.article
            drag={reduced ? false : "y"}
            dragListener={false}
            dragControls={controls}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0.04, bottom: 0.65 }}
            onDragEnd={(_, { offset, velocity }) => {
              if (offset.y > 95 || velocity.y > 650) onClose();
            }}
          >
            <button
              className="close-details"
              onClick={onClose}
              aria-label="Close"
            >
              <X size={19} />
            </button>
            <div className="detail-scroll">
              {project && (
                <div
                  className="preview"
                  onPointerDown={(event) => {
                    if (!reduced && !event.target.closest("button"))
                      controls.start(event);
                  }}
                >
                  <Preview project={project} />
                </div>
              )}
              <motion.div
                className="details"
                initial={{ y: reduced ? 0 : 14, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.24, delay: reduced ? 0 : 0.1 }}
              >
                {project ? <ProjectInfo project={project} /> : <DomainInfo />}
              </motion.div>
            </div>
            {project && !reduced && (
              <motion.div
                aria-hidden="true"
                className="unfold"
                initial={{ opacity: 1 }}
                animate={{ opacity: 0 }}
                transition={{ duration: 0.19, ease: "easeIn" }}
                exit={{
                  opacity: 1,
                  transition: { delay: 0.09, duration: 0.18 },
                }}
              >
                <motion.span
                  className="folder-mark"
                  style={{ scaleY: markScale }}
                >
                  <ProjectMark id={project.id} />
                </motion.span>
              </motion.div>
            )}
          </motion.article>
        </motion.div>
      </dialog>
    </>
  );
}
