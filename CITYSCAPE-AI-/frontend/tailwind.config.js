/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        night: "#020617",
        cyanpulse: "#00E5FF",
        violetedge: "#7C3AED",
      },
      boxShadow: {
        glow: "0 0 40px rgba(0, 229, 255, 0.24)",
      },
      backgroundImage: {
        "city-grid":
          "radial-gradient(circle at top, rgba(0,229,255,0.14), transparent 35%), radial-gradient(circle at 80% 0%, rgba(124,58,237,0.2), transparent 28%), linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
      },
      backgroundSize: {
        "city-grid": "auto, auto, 48px 48px, 48px 48px",
      },
      animation: {
        pulsebadge: "pulsebadge 2s ease-in-out infinite",
        floatcard: "floatcard 5s ease-in-out infinite",
      },
      keyframes: {
        pulsebadge: {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(0, 229, 255, 0.5)" },
          "70%": { boxShadow: "0 0 0 12px rgba(0, 229, 255, 0)" },
        },
        floatcard: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
    },
  },
  plugins: [],
};
