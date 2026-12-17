import React from "react";

/** Lightweight, decorative star field for the portfolio background. */
export default function ShootingStarsBackground() {
  return (
    <div className="shooting-stars-background" aria-hidden="true">
      <div className="shooting-stars-background__stars" />
      <span className="shooting-star shooting-star--one" />
      <span className="shooting-star shooting-star--two" />
      <span className="shooting-star shooting-star--three" />
      <span className="shooting-star shooting-star--four" />
    </div>
  );
}
