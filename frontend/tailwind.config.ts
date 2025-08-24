// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
    content: [
      './components/**/*.{vue,js,ts}',
      './layouts/**/*.vue',
      './pages/**/*.vue',
      './plugins/**/*.{js,ts}',
      './app.vue',
    ],
    theme: {
      extend: {
        screens: {
            'xs': '480px',     // Extra small phones
            'sm': '640px',     // Small
            'md': '768px',     // Medium tablets
            'lg': '1024px',    // Large laptops
            'xl': '1280px',    // Extra large desktops
            '2xl': '1536px',   // Big screens
    
            // Custom breakpoints in between
            'sm-md': '700px',   // between sm and md
            'md-lg': '900px',   // between md and lg
            'lg-xl': '1150px',  // between lg and xl
            'custom': '1400px', // custom wide
            '3xl': '1800px',    // ultra wide screens
            '4xl': '2200px',    // very big displays
          },
      },
    },
    plugins: [],
  }
  