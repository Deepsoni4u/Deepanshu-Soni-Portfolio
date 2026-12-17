"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

type DeferredSectionProps = {
  children: ReactNode;
  id?: string;
  minHeight?: number;
  rootMargin?: string;
};

/**
 * Mounts below-the-fold sections only when they approach the viewport.
 * The wrapper keeps in-page navigation targets available before the section
 * JavaScript is downloaded and reserves space to reduce layout movement.
 */
export default function DeferredSection({
  children,
  id,
  minHeight = 520,
  rootMargin = "500px 0px",
}: DeferredSectionProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const [shouldRender, setShouldRender] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    if (!host || shouldRender) return;

    if (!("IntersectionObserver" in window)) {
      setShouldRender(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldRender(true);
          observer.disconnect();
        }
      },
      { rootMargin, threshold: 0 },
    );

    observer.observe(host);
    return () => observer.disconnect();
  }, [rootMargin, shouldRender]);

  return (
    <div
      ref={hostRef}
      id={id}
      data-deferred-section
      className="scroll-mt-28"
      style={!shouldRender ? { minHeight } : undefined}
    >
      {shouldRender ? children : <div aria-hidden="true" className="w-full" style={{ minHeight }} />}
    </div>
  );
}
