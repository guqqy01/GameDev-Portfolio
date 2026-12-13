import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { copyFileSync, mkdirSync } from 'node:fs'

// Add new pages here so GitHub Pages can load them directly
const routes = [
  'Home',
  'About',
  'Contact',
  'games/the-pilgrims-journey',
  'games/the-blind-mans-requisite',
  'games/the-game-of-life',
  'games/boids',
  'games/shallow-water',
  'games/trash-talk',
  'games/trash-talk/privacy-policy',
]

// GitHub Pages only serves real files, so copy index.html to each page's folder.
// 404.html catches anything missing from the list.
function copyIndexForRoutes() {
  return {
    name: 'copy-index-for-routes',
    apply: 'build',
    closeBundle() {
      for (const route of routes) {
        mkdirSync(`dist/${route}`, { recursive: true })
        copyFileSync('dist/index.html', `dist/${route}/index.html`)
      }
      copyFileSync('dist/index.html', 'dist/404.html')
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), copyIndexForRoutes()],
  base: '/GameDev-Portfolio/',
})