import base44 from "@base44/vite-plugin"
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import path from 'path'
import compression from 'vite-plugin-compression'
import viteImagemin from 'vite-plugin-imagemin'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    base44({
      // Support for legacy code that imports the base44 SDK with @/integrations, @/entities, etc.
      legacySDKImports: process.env.BASE44_LEGACY_SDK_IMPORTS === 'true'
    }),
    react(),
    compression({
      algorithm: 'brotliCompress',
      ext: '.br',
      threshold: 1024,
    }),
    compression({
      algorithm: 'gzip',
      ext: '.gz',
      threshold: 1024,
    }),
    viteImagemin({
      gifsicle: { optimizationLevel: 7 },
      optipng: { optimizationLevel: 7 },
      mozjpeg: { quality: 80 },
      pngquant: { quality: [0.7, 0.9] },
      webp: { quality: 80 },
      avif: { quality: 75 },
    }),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 5174,
    host: true,
    strictPort: true,
    watch: {
      usePolling: true, // Recommended for some Windows environments where HMR might fail
    },
  },
  build: {
    chunkSizeWarningLimit: 500,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            // React core + scheduler (react-dom's runtime dep). Match the
            // exact package paths — the naive '/react-dom/' also catches
            // @floating-ui/react-dom, which pulls that package's deps
            // (@floating-ui/dom, core, utils → 'vendor') back into
            // 'react-vendor', recreating a react-vendor <-> vendor cycle
            // that breaks chunk evaluation order at boot.
            if (
              id.includes('node_modules/react/') ||
              id.includes('node_modules/react-dom/') ||
              id.includes('node_modules/scheduler/')
            ) {
              return 'react-vendor';
            }
            // React Router
            if (id.includes('/react-router') || id.includes('/@remix-run')) {
              return 'router-vendor';
            }
            // Radix UI primitives
            if (id.includes('/@radix-ui/')) {
              return 'radix-vendor';
            }
            // Framer Motion
            if (id.includes('/framer-motion') || id.includes('/motion/')) {
              return 'motion-vendor';
            }
            // Recharts (heavy charting lib)
            if (id.includes('/recharts') || id.includes('/d3-')) {
              return 'charts-vendor';
            }
            // Tanstack Query
            if (id.includes('/@tanstack/')) {
              return 'query-vendor';
            }
            // Lucide icons
            if (id.includes('/lucide-react')) {
              return 'icons-vendor';
            }
            // All other node_modules
            return 'vendor';
          }
          // Shared UI components (shadcn)
          if (id.includes('/src/components/ui/')) {
            return 'ui-components';
          }
        },
      },
    },
  },
});
