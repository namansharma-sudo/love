import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

const [owner, repository] = process.env.GITHUB_REPOSITORY?.split('/') ?? []
const base =
  process.env.GITHUB_ACTIONS === 'true' &&
  repository &&
  repository !== `${owner}.github.io`
    ? `/${repository}/`
    : '/'

// https://vite.dev/config/
export default defineConfig({
  base,
  plugins: [react(), tailwindcss()],
})
