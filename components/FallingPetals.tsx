import React, { useEffect, useState } from 'react';

const PETAL_COUNT = 30;

export const FallingPetals: React.FC = () => {
  const [petals, setPetals] = useState<any[]>([]);

  useEffect(() => {
    // Generate random properties for each petal
    const newPetals = Array.from({ length: PETAL_COUNT }).map((_, i) => ({
      id: i,
      left: Math.random() * 100, // Random horizontal position (0-100%)
      animationDelay: Math.random() * 5, // Random delay so they don't fall all at once
      duration: 6 + Math.random() * 4, // Random fall duration (6s - 10s)
      swayDuration: 3 + Math.random() * 2, // Random sway speed
      size: 15 + Math.random() * 15, // Random size
      opacity: 0.6 + Math.random() * 0.4, // Random opacity
    }));
    setPetals(newPetals);
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-40">
      {petals.map((petal) => (
        <div
          key={petal.id}
          className="absolute"
          style={{
            left: `${petal.left}%`,
            top: '-50px', // Start above viewport
            width: `${petal.size}px`,
            height: `${petal.size}px`,
            opacity: petal.opacity,
            // Combine vertical fall and horizontal sway animations
            animation: `fall ${petal.duration}s linear ${petal.animationDelay}s infinite, sway ${petal.swayDuration}s ease-in-out ${petal.animationDelay}s infinite alternate`
          }}
        >
          {/* Simple Petal SVG Shape */}
          <svg
            viewBox="0 0 30 30"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full drop-shadow-sm"
          >
            <path
              d="M15 0C15 0 20 10 25 15C30 20 15 30 15 30C15 30 0 20 5 15C10 10 15 0 15 0Z"
              fill="#FFB7C5"
            />
          </svg>
        </div>
      ))}
    </div>
  );
};