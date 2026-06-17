/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Space Grotesk"', "system-ui", "sans-serif"],
        body: ['Inter', "system-ui", "sans-serif"],
        pixel: ['"Press Start 2P"', "monospace"],
      },
      colors: {
        ink: {
          900: "#06060c",
          800: "#0a0a14",
          700: "#10101f",
          600: "#161630",
        },
        neon: {
          cyan: "#22d3ee",
          violet: "#a855f7",
          amber: "#fbbf24",
          green: "#34d399",
          pink: "#f472b6",
          blue: "#60a5fa",
        },
      },
      boxShadow: {
        glow: "0 0 24px rgba(34, 211, 238, 0.45)",
        "glow-violet": "0 0 28px rgba(168, 85, 247, 0.5)",
        "glow-amber": "0 0 28px rgba(251, 191, 36, 0.5)",
        panel: "0 20px 60px -20px rgba(0,0,0,0.7)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
          "100%": { backgroundPosition: "0% 50%" },
        },
        pulseRing: {
          "0%": { transform: "scale(0.8)", opacity: "0.8" },
          "100%": { transform: "scale(2.2)", opacity: "0" },
        },
        twinkle: {
          "0%, 100%": { opacity: "0.2" },
          "50%": { opacity: "1" },
        },
      },
      animation: {
        float: "float 4s ease-in-out infinite",
        shimmer: "shimmer 6s ease infinite",
        pulseRing: "pulseRing 2s ease-out infinite",
        twinkle: "twinkle 3s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
