import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import path from 'path'
import compression from 'vite-plugin-compression'

// The franchise page is a standalone static file (public/franchise/index.html),
// not a React route. In dev/preview the SPA history fallback otherwise serves
// the React shell for /franchise/, so rewrite it to the static file.
function franchiseStaticPage() {
  const rewrite = (req, _res, next) => {
    const url = (req.url || '').split('?')[0]
    if (url === '/franchise' || url === '/franchise/') {
      req.url = '/franchise/index.html'
    }
    next()
  }
  return {
    name: 'franchise-static-page',
    configureServer(server) {
      server.middlewares.use(rewrite)
    },
    configurePreviewServer(server) {
      server.middlewares.use(rewrite)
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  base: '/',
  plugins: [
    franchiseStaticPage(),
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
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 5174,
    host: true,
    // Fall back to the next free port instead of hard-failing when a stale
    // dev server (or another tool) is already holding 5174.
    strictPort: false,
    watch: {
      // G: is a local fixed drive, so native FS events work and avoid the
      // heavy CPU / reload churn caused by polling node_modules + dist.
      ignored: ['**/node_modules/**', '**/dist/**', '**/.git/**', '**/public/sitemap*.xml'],
    },
  },
  build: {
    chunkSizeWarningLimit: 500,
    minify: 'terser',
    terserOptions: {
      compress: {
        drop_console: true,
        drop_debugger: true,
        pure_funcs: ['console.log', 'console.info', 'console.debug', 'console.warn'],
        passes: 2,
      },
      mangle: {
        safari10: true,
      },
      format: {
        comments: false,
      },
    },
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            // React core + scheduler (react-dom's runtime dep). Match the
            // exact package paths — the naive '/react-dom/' also catches
            // @floating-ui/react-dom, which pulls that package's deps
            // (@floating-ui/dom, core, utils -> 'vendor') back into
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
            // Radix UI primitives - split by component for better tree-shaking
            if (id.includes('/@radix-ui/react-dialog')) {
              return 'radix-dialog';
            }
            if (id.includes('/@radix-ui/react-dropdown-menu')) {
              return 'radix-dropdown-menu';
            }
            if (id.includes('/@radix-ui/react-select')) {
              return 'radix-select';
            }
            if (id.includes('/@radix-ui/react-tabs')) {
              return 'radix-tabs';
            }
            if (id.includes('/@radix-ui/react-tooltip')) {
              return 'radix-tooltip';
            }
            if (id.includes('/@radix-ui/react-popover')) {
              return 'radix-popover';
            }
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
            // Heavy libs - separate chunks
            if (id.includes('/date-fns') || id.includes('/cmdk') || id.includes('/embla-carousel')) {
              return 'utils-vendor';
            }
            // Form libs
            if (id.includes('/react-hook-form') || id.includes('/@hookform') || id.includes('/zod')) {
              return 'forms-vendor';
            }
            // All other node_modules
            return 'vendor';
          }
          // Shared UI components (shadcn)
          if (id.includes('/src/components/ui/')) {
            return 'ui-components';
          }
        },
        // Better chunk naming for caching
        chunkFileNames: 'assets/js/[name]-[hash].js',
        entryFileNames: 'assets/js/[name]-[hash].js',
        assetFileNames: (assetInfo) => {
          const info = assetInfo.name.split('.');
          const ext = info[info.length - 1];
          if (/\.(png|jpe?g|gif|svg|webp|avif)$/.test(assetInfo.name)) {
            return `assets/images/[name]-[hash].${ext}`;
          }
          if (/\.css$/.test(assetInfo.name)) {
            return `assets/css/[name]-[hash].${ext}`;
          }
          return `assets/[name]-[hash].${ext}`;
        },
      },
    },
  },
})
