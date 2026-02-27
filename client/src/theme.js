export const theme = {
    colors: {
        brand: '#EA580C',       // Burnt orange (Primary brand / CTA)
        primary: '#0F172A',     // Navy (Main text)
        secondary: '#475569',   // Slate 600 (Muted text)
        accent: '#38BDF8',      // Sky blue (Links / subtle contrast)
        background: '#FFF7ED',  // Warm light background
        surface: '#FFFFFF',    // Cards / surfaces
        border: '#FED7AA',      // Soft orange border (subtle, warm)
        success: '#22C55E',     // Green 500 (Success)
        danger: '#EF4444',      // Red 500 (Errors)
        warning: '#F59E0B',     // Amber 500 (Warnings)
        info: '#38BDF8'         // Sky blue (Info states)
    },
    extend: {
        animation: {
            'float': 'float 6s ease-in-out infinite',
            'fade-in-down': 'fade-in-down 0.5s ease-out',
        },
        keyframes: {
            float: {
                '0%, 100%': { transform: 'translateY(0)' },
                '50%': { transform: 'translateY(-20px)' },
            },
            'fade-in-down': {
                '0%': { opacity: '0', transform: 'translateY(-10px)' },
                '100%': { opacity: '1', transform: 'translateY(0)' },
            }
        }
    }
};
