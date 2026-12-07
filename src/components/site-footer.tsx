import { useEffect, useState } from "react";

function SiteFooter() {
  const [time, setTime] = useState<{ label: string; stamp: string }>({
    label: "",
    stamp: "",
  });

  useEffect(() => {
    const format = () => {
      const now = new Date();
      setTime({
        label: new Intl.DateTimeFormat(undefined, {
          hour: "numeric",
          minute: "2-digit",
        }).format(now),
        stamp: now.toISOString(),
      });
    };

    format();
    const id = window.setInterval(format, 30_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <footer className="footer">
      <span>© 2026 Kourosh Alasti</span>
      {time.label ? (
        <time className="footer-time" dateTime={time.stamp}>
          {time.label}
        </time>
      ) : (
        <span className="footer-time" aria-hidden="true" />
      )}
    </footer>
  );
}

export default SiteFooter;
