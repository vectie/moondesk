import { defineConfig } from 'vite'
import { fileURLToPath } from 'node:url'
import rabbita from '@rabbita/vite'

function moondeskRabbita() {
  const plugin = rabbita({ mainPkgDir: 'main' })
  const resolveEntry = plugin.resolveId
  // This app has one generated entry. The plugin otherwise recompiles MoonBit
  // while resolving every ordinary .js dependency in the coding tools.
  plugin.resolveId = function (source, ...args) {
    const clean = source.split('?', 1)[0]
    if (clean !== '/main.js' && clean !== 'main.js') return null
    return resolveEntry.call(this, source, ...args)
  }
  return plugin
}

function moondeskMoonbitBrowserShim() {
  return {
    name: 'moondesk-moonbit-browser-shim',
    enforce: 'post',
    transform(code, id) {
      const main = id === '\0rabbita:main-entry'
      if (!main && !code.includes('require("process")')) {
        return null
      }
      let next = code
        .replaceAll(
          `let process = require("process");
  return process.platform === "win32";`,
          `return typeof navigator !== "undefined" &&
    /Windows/i.test(navigator.userAgent || navigator.platform || "");`,
        )
        .replaceAll(
          `return require("process").platform==="win32"`,
          `return typeof navigator!="undefined"&&/Windows/i.test(navigator.userAgent||navigator.platform||"")`,
        )
      if (main) {
        // Rabbita 0.17 exposes no scheduler hook. Adapt only its Window FFI
        // in the generated entry, never window.requestAnimationFrame itself.
        const binding = /\(self,\s*f\)\s*=>\s*self\.requestAnimationFrame\(f\)/g
        if (next.match(binding)?.length !== 1) {
          throw new Error('Check the Rabbita frame binding after upgrading the UI runtime')
        }
        next = "import { requestWorkspaceFrame } from '/workspace-frame.js'\n" +
          next.replace(binding, 'requestWorkspaceFrame')
      }
      return next === code ? null : { code: next, map: null }
    },
  }
}

export default defineConfig({
  resolve: {
    alias: {
      '@moonleaf-view': fileURLToPath(new URL(
        `./_build/js/${process.env.NODE_ENV === 'production' ? 'release' : 'debug'}/build/vectie/moondesk-rabbita/`,
        import.meta.url,
      )).replace(/\/$/, ''),
    },
  },
  // The platform build is mounted below /moondesk/; standalone preview keeps /.
  base: process.env.MOONDESK_BASE_PATH || '/',
  build: {
    minify: 'terser',
    terserOptions: {
      compress: {
        passes: 4,
        toplevel: true,
        unsafe_arrows: true,
        // JSON passed to typed MoonBit decoders must retain boolean values.
        booleans_as_integers: false,
      },
      mangle: { toplevel: true },
      format: { comments: false },
    },
    // Size budgets are temporarily non-blocking while the coding workflow grows.
    // bundle-split.test.mjs still reports the raw and gzip sizes for visibility.
    chunkSizeWarningLimit: Number.MAX_SAFE_INTEGER,
  },
  server: {
    proxy: {
      '/api': process.env.MOONDESK_API_ORIGIN || 'http://127.0.0.1:4321',
    },
  },
  preview: {
    proxy: {
      '/api': process.env.MOONDESK_API_ORIGIN || 'http://127.0.0.1:4321',
    },
  },
  plugins: [moondeskRabbita(), moondeskMoonbitBrowserShim()],
})
