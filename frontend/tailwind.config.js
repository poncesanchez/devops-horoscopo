/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        cosmic: {
          void: "#0a0612",
          deep: "#120a22",
          nebula: "#1e1040",
          accent: "#c9a227",
          moon: "#e8e4f0",
          rose: "#6b2d5c",
          cyan: "#3d7ea6",
        },
      },
      fontFamily: {
        display: ["Cinzel", "Georgia", "serif"],
        sans: ["Outfit", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "star-grid":
          "radial-gradient(1px 1px at 20% 30%, rgba(255,255,255,0.35) 50%, transparent 51%), radial-gradient(1px 1px at 60% 70%, rgba(255,255,255,0.2) 50%, transparent 51%), radial-gradient(1px 1px at 80% 20%, rgba(255,255,255,0.25) 50%, transparent 51%), radial-gradient(1px 1px at 40% 80%, rgba(255,255,255,0.15) 50%, transparent 51%)",
      },
      animation: {
        float: "float 8s ease-in-out infinite",
        pulseSlow: "pulseGlow 4s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        },
        pulseGlow: {
          "0%, 100%": { opacity: "0.5" },
          "50%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};
