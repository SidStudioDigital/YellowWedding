module.exports = {
  content: [
    "./pages/*.{html,js}",
    "./index.html",
    "./js/*.js"
  ],
  theme: {
    extend: {
      colors: {
        // Primary Colors - Elegant Gold
        primary: {
          50: "#FEFBF0", // gold-50
          100: "#FDF6D8", // gold-100
          200: "#FBEDB1", // gold-200
          300: "#F8E08A", // gold-300
          400: "#F5D463", // gold-400
          500: "#D4AF37", // gold-500
          600: "#B8962F", // gold-600
          700: "#9C7D27", // gold-700
          800: "#80641F", // gold-800
          900: "#644B17", // gold-900
          DEFAULT: "#D4AF37", // gold-500
        },
        
        // Secondary Colors - Warm Cream
        secondary: {
          50: "#FEFCF8", // cream-50
          100: "#F8F5F0", // cream-100
          200: "#F1EBE1", // cream-200
          300: "#EAE1D2", // cream-300
          400: "#E3D7C3", // cream-400
          500: "#DCC8A8", // cream-500
          DEFAULT: "#F8F5F0", // cream-100
        },
        
        // Accent Colors - Soft Rose
        accent: {
          50: "#FDF2F8", // rose-50
          100: "#FCE7F3", // rose-100
          200: "#FBCFE8", // rose-200
          300: "#E8B4CB", // rose-300
          400: "#D69BB8", // rose-400
          500: "#C482A5", // rose-500
          DEFAULT: "#E8B4CB", // rose-300
        },
        
        // Background Colors
        background: "#FFFFFF", // white
        surface: "#FEFCF8", // ivory-50
        
        // Text Colors
        text: {
          primary: "#2C2C2C", // gray-800
          secondary: "#6B6B6B", // gray-500
        },
        
        // Status Colors
        success: {
          50: "#F0F9FF", // green-50
          100: "#DCFCE7", // green-100
          500: "#7FB069", // green-500
          DEFAULT: "#7FB069", // green-500
        },
        warning: {
          50: "#FFFBEB", // amber-50
          100: "#FEF3C7", // amber-100
          400: "#F4A261", // amber-400
          DEFAULT: "#F4A261", // amber-400
        },
        error: {
          50: "#FEF2F2", // red-50
          100: "#FEE2E2", // red-100
          400: "#E76F51", // red-400
          DEFAULT: "#E76F51", // red-400
        },
      },
      
      fontFamily: {
        'playfair': ['Playfair Display', 'serif'],
        'inter': ['Inter', 'sans-serif'],
        'script': ['Dancing Script', 'cursive'],
        'sans': ['Inter', 'sans-serif'],
        'serif': ['Playfair Display', 'serif'],
      },
      
      fontSize: {
        'hero': ['3.5rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        'display': ['2.5rem', { lineHeight: '1.2', letterSpacing: '-0.01em' }],
        'heading': ['2rem', { lineHeight: '1.3' }],
        'subheading': ['1.5rem', { lineHeight: '1.4' }],
        'body': ['1rem', { lineHeight: '1.6' }],
        'small': ['0.875rem', { lineHeight: '1.5' }],
      },
      
      boxShadow: {
        'subtle': '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
        'card': '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
        'elegant': '0 10px 25px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
      },
      
      borderRadius: {
        'elegant': '12px',
        'soft': '8px',
      },
      
      spacing: {
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      
      animation: {
        'fade-in': 'fadeIn 0.6s ease-in-out',
        'slide-up': 'slideUp 0.8s ease-out',
        'bounce-gentle': 'bounceGentle 2s infinite',
        'pulse-soft': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      
      transitionDuration: {
        '250': '250ms',
        '400': '400ms',
      },
      
      transitionTimingFunction: {
        'elegant': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      
      backdropBlur: {
        'elegant': '12px',
      },
      
      gradientColorStops: {
        'primary-gradient': {
          '0%': '#D4AF37',
          '100%': '#B8962F',
        },
        'romantic-gradient': {
          '0%': '#E8B4CB',
          '50%': '#D4AF37',
          '100%': '#F8F5F0',
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms')({
      strategy: 'class',
    }),
    require('@tailwindcss/typography'),
  ],
}