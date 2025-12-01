import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    // plugin @tailwindcss/vite removido — use Tailwind via PostCSS (postcss.config.cjs + tailwind.config.cjs)
  ],
})