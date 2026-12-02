import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// BASE_PATH is set by the GitHub Pages workflow (e.g. "/sai-shivam/").
// Use "/" for a custom domain or local preview.
const base = process.env.BASE_PATH || '/'

// https://vite.dev/config/
export default defineConfig({
  base,
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  define: {
    __BUILD_YEAR__: JSON.stringify(new Date().getFullYear()),
  },
  plugins: [react(), babel({ presets: [reactCompilerPreset()] }), tailwindcss()],
  ssr: {
    // bundle packages that ship ESM without "type": "module"
    noExternal: ['gsap', '@gsap/react', 'lenis'],
  },
  build: {
    target: 'es2022',
    cssCodeSplit: true,
  },
})
