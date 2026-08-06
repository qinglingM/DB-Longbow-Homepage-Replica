"use client";

import { useEffect, useRef } from "react";

export default function Home() {
  const frameRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    const forwardHash = () => {
      try {
        const hash = frame.contentWindow?.location.hash;
        if (hash && window.location.hash !== hash) {
          history.replaceState(null, "", hash);
        }
      } catch {
        // The replica is served from the same site; this only protects the shell.
      }
    };
    frame.addEventListener("load", forwardHash);
    return () => frame.removeEventListener("load", forwardHash);
  }, []);

  return (
    <main className="replica-shell">
      <iframe
        ref={frameRef}
        className="replica-frame"
        src="/longbow.html"
        title="ARC homepage motion experience"
        allow="autoplay; fullscreen"
      />
    </main>
  );
}
