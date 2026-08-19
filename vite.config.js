import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base must match the GitHub Pages project-page path (username.github.io/meridian-labs/) so
// built asset URLs resolve correctly when served from a subpath instead of the domain root.
export default defineConfig({
  base: '/meridian-labs/',
  plugins: [react()],
})
