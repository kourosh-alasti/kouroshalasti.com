import { useEffect, useRef } from "react";
import { useVersion } from "../version";

const INTERACTIVE = "a, button, summary, label, input, select, textarea, [role='button']";

function SiteCursor() {
  const { version } = useVersion();
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    if (!cursor || version !== "v2") return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!fine.matches) return;

    const root = document.documentElement;

    const move = (event: PointerEvent) => {
      cursor.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0)`;
      const hit = document.elementFromPoint(event.clientX, event.clientY);
      cursor.classList.toggle("is-pointer", Boolean(hit?.closest(INTERACTIVE)));
      if (!cursor.classList.contains("is-on")) {
        cursor.classList.add("is-on");
        root.dataset.cursor = "custom";
      }
    };

    const hide = () => {
      cursor.classList.remove("is-on");
      delete root.dataset.cursor;
    };

    window.addEventListener("pointermove", move);
    root.addEventListener("pointerleave", hide);
    return () => {
      hide();
      window.removeEventListener("pointermove", move);
      root.removeEventListener("pointerleave", hide);
    };
  }, [version]);

  if (version !== "v2") return null;

  return (
    <div className="site-cursor" ref={cursorRef} aria-hidden="true">
      <svg className="cursor-arrow" width="20" height="26" viewBox="0 0 28 36">
        <path
          d="M6 6 6 30 13 23 23 23Z"
          fill="#1a1a1a"
          stroke="#fff"
          strokeWidth="3.5"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      </svg>
      <svg className="cursor-pointer" width="18" height="18" viewBox="0 0 24 24">
        <path
          d="M9.2 2.2c1 0 1.8.8 1.8 1.8v7.2h.8V6.4c0-1 .8-1.8 1.8-1.8s1.8.8 1.8 1.8V11h.8V8c0-1 .8-1.8 1.8-1.8s1.8.8 1.8 1.8v7.2c0 3.8-2.8 6.6-6.4 6.6h-.8c-3 0-5.2-1.7-6-4l-1.5-3.8c-.4-1 .15-2 1.15-2.2.75-.2 1.45.15 1.75.8l1 1.7V4c0-1 .8-1.8 1.8-1.8z"
          fill="#1a1a1a"
          stroke="#fff"
          strokeWidth="3.2"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export default SiteCursor;
