import { useEffect, useId, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { event } from "onedollarstats";
import { PROJECTS, type Project } from "../content/projects";

function useMedia(query: string) {
  const [matches, setMatches] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(query);
    const update = () => setMatches(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, [query]);

  return matches;
}

const easeOut = [0.23, 1, 0.32, 1] as const;

function closeDelay(index: number, count: number, narrow: boolean) {
  if (narrow) {
    const row = index < 4 ? 0 : 1;
    const rowIndex = row === 0 ? index : index - 4;
    const rowCount = row === 0 ? 4 : 3;
    const fromCenter = Math.abs(rowIndex - (rowCount - 1) / 2);
    return row * 0.04 + ((rowCount - 1) / 2 - fromCenter) * 0.018;
  }

  const fromCenter = Math.abs(index - (count - 1) / 2);
  return ((count - 1) / 2 - fromCenter) * 0.02;
}

function fileTransform(index: number, count: number, narrow: boolean, lift: boolean) {
  if (narrow) {
    const row = index < 4 ? 0 : 1;
    const rowIndex = row === 0 ? index : index - 4;
    const rowCount = row === 0 ? 4 : 3;
    const step = 84;
    const origin = -((rowCount - 1) * step) / 2;
    const t = rowIndex / (rowCount - 1);
    return {
      x: origin + rowIndex * step,
      y: (row === 0 ? -156 : -52) - (lift ? 18 : 0),
      rot: lift ? 0 : (t - 0.5) * 7,
      scale: lift ? 1.06 : 1,
    };
  }

  const t = count <= 1 ? 0.5 : index / (count - 1);
  const x = (t - 0.5) * 448;
  const arc = Math.sin(t * Math.PI);
  const y = -78 - arc * 40 - (lift ? 26 : 0);
  const rot = (t - 0.5) * (lift ? 4 : 24);
  const scale = lift ? 1.14 : 1;
  return { x, y, rot, scale };
}

function ProjectFile({
  project,
  index,
  count,
  open,
  narrow,
  active,
  dim,
  onActivate,
  onDeactivate,
}: {
  project: Project;
  index: number;
  count: number;
  open: boolean;
  narrow: boolean;
  active: boolean;
  dim: boolean;
  onActivate: () => void;
  onDeactivate: () => void;
}) {
  const reduce = useReducedMotion();
  const place = fileTransform(index, count, narrow, active);
  const label = project.name === "@better-auth/tenancy" ? "Tenancy" : project.name;
  const gather = closeDelay(index, count, narrow);

  return (
    <li>
      <motion.a
        className="folder-file"
        href={project.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={project.name}
        aria-hidden={!open}
        tabIndex={open ? 0 : -1}
        style={{
          zIndex: active
            ? 40
            : narrow
              ? index < 4
                ? index + 2
                : index + 12
              : 12 - Math.abs(index - (count - 1) / 2),
          textAlign: narrow
            ? "center"
            : index < (count - 1) / 2
              ? "left"
              : index > (count - 1) / 2
                ? "right"
                : "center",
        }}
        initial={false}
        animate={{
          transform: open
            ? `translate(${place.x}px, ${place.y}px) rotate(${place.rot}deg) scale(${place.scale})`
            : "translate(0px, 12px) rotate(0deg) scale(0.92)",
          opacity: open ? (dim ? 0.55 : 1) : 0,
        }}
        transition={
          reduce
            ? { duration: 0 }
            : open
              ? {
                  transform: {
                    type: "spring",
                    duration: active ? 0.38 : 0.5,
                    bounce: active ? 0.12 : 0.16,
                    delay: active ? 0 : index * 0.035,
                  },
                  opacity: {
                    duration: 0.2,
                    ease: easeOut,
                    delay: active ? 0 : index * 0.035,
                  },
                }
              : {
                  transform: { duration: 0.26, ease: easeOut, delay: gather },
                  opacity: { duration: 0.16, ease: easeOut, delay: gather + 0.08 },
                }
        }
        onMouseEnter={onActivate}
        onMouseLeave={onDeactivate}
        onFocus={onActivate}
        onBlur={onDeactivate}
        onClick={() => event(`Project Click: ${project.name}`)}
      >
        <img src={project.image} alt="" width={200} height={120} />
        <span>{label}</span>
      </motion.a>
    </li>
  );
}

function ProjectFolder() {
  const reduce = useReducedMotion();
  const narrow = useMedia("(max-width: 700px)");
  const fineHover = useMedia("(hover: hover) and (pointer: fine)");
  const stageRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const filesId = useId();
  const [pinned, setPinned] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [active, setActive] = useState<number | null>(null);

  const open = fineHover ? pinned || (hovered && !dismissed) : pinned;

  useEffect(() => {
    if (!open) return;

    function onPointerDown(pointerEvent: PointerEvent) {
      if (!stageRef.current?.contains(pointerEvent.target as Node)) {
        setPinned(false);
        setHovered(false);
        setDismissed(false);
        setActive(null);
      }
    }

    function onKeyDown(keyEvent: KeyboardEvent) {
      if (keyEvent.key !== "Escape") return;
      setPinned(false);
      setHovered(false);
      setDismissed(true);
      setActive(null);
      buttonRef.current?.focus();
    }

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  function onFolderClick() {
    setDismissed(false);
    if (fineHover) {
      setPinned(true);
    } else {
      setPinned((value) => !value);
    }
  }

  return (
    <div
      ref={stageRef}
      className={open ? "folder-stage is-open" : "folder-stage"}
      style={
        {
          "--file-w": narrow ? "78px" : "116px",
          "--file-h": narrow ? "108px" : "150px",
          "--fan-space": narrow ? "236px" : "210px",
        } as React.CSSProperties
      }
      onMouseEnter={() => {
        if (!fineHover) return;
        setHovered(true);
      }}
      onMouseLeave={() => {
        setHovered(false);
        setDismissed(false);
        setActive(null);
      }}
      onFocus={() => setHovered(true)}
      onBlur={(blurEvent) => {
        if (!blurEvent.currentTarget.contains(blurEvent.relatedTarget as Node | null)) {
          setHovered(false);
          setActive(null);
        }
      }}
    >
      <div className="fan-reserve" aria-hidden="true">
        <div>
          <div className="fan-reserve-inner" />
        </div>
      </div>

      <div className="finder-folder-wrap">
        <button
          ref={buttonRef}
          type="button"
          className="finder-folder"
          aria-expanded={open}
          aria-controls={filesId}
          aria-label="Projects"
          onClick={onFolderClick}
        >
          <span className="folder-back" aria-hidden="true">
            <span className="folder-tab" />
            <span className="folder-back-body" />
          </span>
          <motion.span
            className="folder-sheet"
            aria-hidden="true"
            initial={false}
            animate={{
              transform: open && !reduce ? "translateY(-16px)" : "translateY(10px)",
            }}
            transition={
              reduce
                ? { duration: 0 }
                : open
                  ? { type: "spring", duration: 0.45, bounce: 0.08 }
                  : { duration: 0.22, ease: easeOut, delay: 0.04 }
            }
          />
          <motion.span
            className="folder-front"
            aria-hidden="true"
            initial={false}
            animate={{
              transform:
                open && !reduce ? "rotateX(26deg)" : "rotateX(0deg)",
            }}
            transition={
              reduce
                ? { duration: 0 }
                : open
                  ? { type: "spring", duration: 0.46, bounce: 0.1 }
                  : { duration: 0.26, ease: easeOut, delay: 0.08 }
            }
          />
        </button>

        <ul className="folder-files" id={filesId}>
          {PROJECTS.map((project, index) => (
            <ProjectFile
              key={project.name}
              project={project}
              index={index}
              count={PROJECTS.length}
              open={open}
              narrow={narrow}
              active={active === index}
              dim={active !== null && active !== index}
              onActivate={() => setActive(index)}
              onDeactivate={() => setActive((current) => (current === index ? null : current))}
            />
          ))}
        </ul>
      </div>

      <h2 className="folder-caption" id="projects-heading">
        Projects
      </h2>
    </div>
  );
}

export default ProjectFolder;
