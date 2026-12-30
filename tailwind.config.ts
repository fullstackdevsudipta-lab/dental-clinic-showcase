/** @type {import('tailwindcss').Config} */
export default {
    content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
    theme: {
        extend: {
            colors: {
                background: "#F8FAFC",
                primary: "#2878B8",
                "primary-dark": "#1F6098",
                "primary-light": "#E6F2FA",
                teal: "#DDF3EF",
                white: "#FFFFFF",
                ink: "#263746",
                muted: "#64748B",
                border: "#E2E8F0",
                "border-strong": "#CBD5E1",
                success: "#2F855A",
                "success-bg": "#F0FFF4",
                error: "#C53030",
                "error-bg": "#FFF5F5",
            },
            fontFamily: {
                heading: ["Poppins", "system-ui", "sans-serif"],
                body: ["Inter", "system-ui", "sans-serif"],
            },
            fontSize: {
                "body": ["17px", { lineHeight: "1.65" }],
                "body-lg": ["19px", { lineHeight: "1.65" }],
            },
            borderRadius: {
                card: "16px",
                pill: "999px",
            },
            boxShadow: {
                card: "0 8px 24px rgba(38, 55, 70, 0.08)",
                "card-hover": "0 12px 32px rgba(38, 55, 70, 0.12)",
                header: "0 2px 12px rgba(38, 55, 70, 0.06)",
            },
            maxWidth: {
                container: "1200px",
            },
        },
    },
    plugins: [],
};