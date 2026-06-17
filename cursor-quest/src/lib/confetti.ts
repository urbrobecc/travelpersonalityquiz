import confetti from "canvas-confetti";

const COLORS = ["#6366f1", "#f43f5e", "#f59e0b", "#10b981", "#8b5cf6", "#0e0e12"];

// Big celebratory finale burst (used on the final screen).
export function fireFinale() {
  const duration = 2200;
  const end = Date.now() + duration;

  // initial center pop
  confetti({
    particleCount: 120,
    spread: 90,
    startVelocity: 45,
    origin: { y: 0.6 },
    colors: COLORS,
  });

  const frame = () => {
    confetti({
      particleCount: 4,
      angle: 60,
      spread: 60,
      origin: { x: 0 },
      colors: COLORS,
    });
    confetti({
      particleCount: 4,
      angle: 120,
      spread: 60,
      origin: { x: 1 },
      colors: COLORS,
    });
    if (Date.now() < end) requestAnimationFrame(frame);
  };
  frame();
}

// Small pop near a point (0..1 coords) — used when advancing worlds.
export function firePop(x = 0.5, y = 0.5, color?: string) {
  confetti({
    particleCount: 28,
    spread: 70,
    startVelocity: 32,
    scalar: 0.8,
    origin: { x, y },
    colors: color ? [color, "#0e0e12"] : COLORS,
  });
}
