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

function pointerInFan(stage: HTMLElement, x: number, y: number) {
  const rects = [stage.getBoundingClientRect()];
  stage.querySelectorAll(".folder-file").forEach((node) => {
    rects.push(node.getBoundingClientRect());
  });
  let top = Infinity;
  let left = Infinity;
  let right = -Infinity;
  let bottom = -Infinity;
  for (const rect of rects) {
    top = Math.min(top, rect.top);
    left = Math.min(left, rect.left);
    right = Math.max(right, rect.right);
    bottom = Math.max(bottom, rect.bottom);
  }
  const pad = 20;
  return x >= left - pad && x <= right + pad && y >= top - pad && y <= bottom + pad;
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
  const x = (t - 0.5) * 520;
  const arc = Math.sin(t * Math.PI);
  const y = -88 - arc * 16 - (lift ? 10 : 0);
  const rot = (t - 0.5) * (lift ? 6 : 14);
  const scale = lift ? 1.04 : 1;
  return { x, y, rot, scale };
}

function ProjectFile({
  project,
  index,
  count,
  open,
  entering,
  narrow,
  active,
  onActivate,
  onDeactivate,
}: {
  project: Project;
  index: number;
  count: number;
  open: boolean;
  entering: boolean;
  narrow: boolean;
  active: boolean;
  onActivate: () => void;
  onDeactivate: () => void;
}) {
  const reduce = useReducedMotion();
  const place = fileTransform(index, count, narrow, active);
  const label = project.name === "@better-auth/tenancy" ? "Tenancy" : project.name;

  return (
    <li>
      <motion.a
        className="folder-file"
        href={project.href}
        target="_blank"
        rel="noopener noreferrer"
        data-index={index}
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
          opacity: open ? 1 : 0,
        }}
        transition={
          reduce
            ? { duration: 0 }
            : !open
              ? {
                  transform: { duration: 0.22, ease: easeOut },
                  opacity: { duration: 0.12, ease: easeOut, delay: 0.1 },
                }
              : active || !entering
                ? {
                    transform: { duration: 0.16, ease: easeOut },
                    opacity: { duration: 0.14, ease: easeOut },
                  }
                : {
                    transform: { duration: 0.3, ease: easeOut },
                    opacity: { duration: 0.18, ease: easeOut },
                  }
        }
        onFocus={onActivate}
        onBlur={onDeactivate}
        onClick={() => event(`Project Click: ${project.name}`)}
      >
        <div className="folder-file-face">
          <img src={project.image} alt="" width={200} height={120} />
          <span>{label}</span>
        </div>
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
  const hoverReady = useRef(false);
  const wasOpen = useRef(false);
  const pointer = useRef({ x: 0, y: 0, seen: false });
  const pinnedRef = useRef(false);
  const hoveredRef = useRef(false);
  const filesId = useId();
  const [pinned, setPinned] = useState(false);
  const [hovered, setHovered] = useState(false);
  pinnedRef.current = pinned;
  hoveredRef.current = hovered;
  const [dismissed, setDismissed] = useState(false);
  const [active, setActive] = useState<number | null>(null);

  const open = fineHover ? pinned || (hovered && !dismissed) : pinned;
  const entering = open && !wasOpen.current;

  useEffect(() => {
    const track = (event: PointerEvent) => {
      pointer.current = { x: event.clientX, y: event.clientY, seen: true };
      const stage = stageRef.current;
      if (!stage || !hoverReady.current || pinnedRef.current || !hoveredRef.current) return;
      if (pointerInFan(stage, event.clientX, event.clientY)) return;
      setHovered(false);
      setDismissed(false);
      setActive(null);
    };
    window.addEventListener("pointermove", track);
    return () => window.removeEventListener("pointermove", track);
  }, []);

  useEffect(() => {
    wasOpen.current = open;
    if (!open) {
      hoverReady.current = false;
      return;
    }
    const id = window.setTimeout(() => {
      hoverReady.current = true;
      const stage = stageRef.current;
      const point = pointer.current;
      if (!stage || !point.seen) return;
      if (!pointerInFan(stage, point.x, point.y)) {
        setHovered(false);
        setDismissed(false);
        setActive(null);
      }
    }, reduce ? 0 : 320);
    return () => window.clearTimeout(id);
  }, [open, reduce]);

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
          "--file-w": narrow ? "78px" : "104px",
          "--file-h": narrow ? "108px" : "136px",
        } as React.CSSProperties
      }
      onPointerMove={(event) => {
        pointer.current = { x: event.clientX, y: event.clientY, seen: true };
        if (!fineHover || !open || !hoverReady.current) return;
        const hit = document.elementFromPoint(event.clientX, event.clientY);
        const file = hit?.closest<HTMLElement>(".folder-file");
        const index = file ? Number(file.dataset.index) : Number.NaN;
        setActive(Number.isInteger(index) ? index : null);
      }}
      onMouseEnter={() => {
        if (!fineHover) return;
        setHovered(true);
      }}
      onFocus={() => setHovered(true)}
      onBlur={(blurEvent) => {
        if (!blurEvent.currentTarget.contains(blurEvent.relatedTarget as Node | null)) {
          setHovered(false);
          setActive(null);
        }
      }}
    >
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
                  ? { duration: 0.28, ease: easeOut }
                  : { duration: 0.18, ease: easeOut }
            }
          />
          <motion.span
            className="folder-front"
            aria-hidden="true"
            initial={false}
            animate={{
              transform:
                open && !reduce ? "rotateX(-28deg)" : "rotateX(0deg)",
            }}
            transition={
              reduce
                ? { duration: 0 }
                : open
                  ? { duration: 0.28, ease: easeOut }
                  : { duration: 0.2, ease: easeOut, delay: 0.04 }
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
              entering={entering}
              narrow={narrow}
              active={active === index}
              onActivate={() => setActive(index)}
              onDeactivate={() => setActive((current) => (current === index ? null : current))}
            />
          ))}
        </ul>
        <p className="folder-hint" aria-hidden="true">
          <span>hover me</span>
          <svg width="108" height="32" viewBox="0 0 108 32" fill="none">
            <path
              d="M100 4C74 2 42 10 16 24"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            <path
              d="M28 14 14 26 30 28"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </p>
      </div>

      <h2 className="folder-caption" id="projects-heading">
        Projects
      </h2>
    </div>
  );
}

export default ProjectFolder;
