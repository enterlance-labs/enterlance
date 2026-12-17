import { motion } from "motion/react";
import "./folder.css";

export function ProjectMark({ id }) {
  if (id === "dvizh") return <span className="dvizh-mark" />;
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" fillRule="evenodd">
      {id === "vpn" && (
        <path d="M16 1.5c2.4 1.9 6.7 3.9 12 4.7v8.4c0 8.3-6 13.3-12 16-6-2.7-12-7.7-12-16V6.2C9.3 5.4 13.6 3.4 16 1.5Zm2 5.9-8.6 10h5.7l-1.6 7.7L23 13.7h-6.2Z" />
      )}
      {id === "tennis" && (
        <path d="M2.1 14.5A14 14 0 0 1 14.5 2.1a14 14 0 0 1-12.4 12.4Zm27.8 3a14 14 0 0 1-12.4 12.4 14 14 0 0 1 12.4-12.4Zm-27.8-.3A16.7 16.7 0 0 0 17.2 2.1a14 14 0 0 1 12.7 12.7 16.7 16.7 0 0 0-15.1 15.1A14 14 0 0 1 2.1 17.2Z" />
      )}
      {id === "sender" && (
        <path d="M2 14.5 27.8 4c1.9-.8 2.9.4 2.5 2.6l-4.1 20.1c-.3 1.5-1.5 2.2-3.1 1L12.8 20c-1-.7-.8-1.4 0-2.2l10.3-9c.7-.7.1-1-.7-.5L9 16.8c-1 .6-1.6.7-2.8.4L2 15.9c-1-.3-1-.9 0-1.4Z" />
      )}
      {id === "paste" && (
        <>
          <rect x="10" y="2" width="12" height="6" rx="3" />
          <path d="M8 5a5 5 0 0 0 5 5h6a5 5 0 0 0 5-5h1a3 3 0 0 1 3 3v19a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3Zm2 9a1.2 1.2 0 0 0 0 2.4h12a1.2 1.2 0 0 0 0-2.4Zm0 6a1.2 1.2 0 0 0 0 2.4h8a1.2 1.2 0 0 0 0-2.4Z" />
        </>
      )}
      {id === "contacts" && (
        <path d="M8 2h13q5 0 5 5v18q0 5-5 5H8q-5 0-5-5V7q0-5 5-5Zm6.5 5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9ZM7 23q0 1.5 1.5 1.5h12Q22 24.5 22 23c0-7.3-15-7.3-15 0ZM28 6q3 0 3 2v3q0 2-3 2Zm0 10q3 0 3 2v3q0 2-3 2Z" />
      )}
      {id === "logger" && (
        <path d="M7 4h18q6 0 6 6v12q0 6-6 6H7q-6 0-6-6V10q0-6 6-6Zm.4 8.6 4.3 3.4-4.3 3.4a1.5 1.5 0 0 0 1.9 2.4l5.8-4.6a1.5 1.5 0 0 0 0-2.4l-5.8-4.6a1.5 1.5 0 0 0-1.9 2.4ZM17.5 19a1.5 1.5 0 0 0 0 3H24a1.5 1.5 0 0 0 0-3Z" />
      )}
      {id === "currency" && (
        <path d="M16 1.5a14.5 14.5 0 1 0 0 29 14.5 14.5 0 0 0 0-29ZM15 6v2c-7 1-6.7 8-.5 9.2l2 .4c3.9.9 3.4 3.9-.5 3.9-2 0-3.1-.9-3.6-2.5H9.5c.3 2.8 2.1 4.5 5.5 5v2h2v-2c7.2-.8 7.7-8 .4-9.4l-2-.4c-3.6-.7-3.2-3.7.7-3.7 1.8 0 2.8.8 3.2 2.1h2.9c-.2-2.6-2.2-4.2-5.2-4.6V6Z" />
      )}
      {id === "archive" && (
        <>
          <rect x="1" y="4" width="30" height="7" rx="2.5" />
          <path d="M3 13h26v11q0 5-5 5H8q-5 0-5-5Zm9 3a1.5 1.5 0 0 0 0 3h8a1.5 1.5 0 0 0 0-3Z" />
        </>
      )}
    </svg>
  );
}

export default function Folder({ project }) {
  return (
    <motion.span
      layout
      className="folder"
      data-project={project.id}
      aria-hidden="true"
    >
      <span className="folder-back" />
      <span className="paper paper-back" />
      <span className="paper paper-front">
        {project.previews ? (
          <img src={project.previews[0].src} alt="" />
        ) : (
          <span className="paper-lines" />
        )}
      </span>
      <span className="folder-cover">
        <span className="folder-mark">
          <ProjectMark id={project.id} />
        </span>
      </span>
    </motion.span>
  );
}
