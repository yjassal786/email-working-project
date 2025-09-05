import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  
  return {
    plugins: [react()],
    build: {
      outDir: 'dist',
      sourcemap: false,
    },
    server: {
      proxy: {
        '/api': {
          target: mode === 'production' 
            ? 'https://your-backend-url.onrender.com'  // You'll update this after backend deployment
            : 'http://localhost:3000',
          changeOrigin: true,
        }
      }
    }
  };
});