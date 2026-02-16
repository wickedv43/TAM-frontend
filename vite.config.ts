/// <reference types="vite/client" />
/// <reference types="vite-plugin-svgr/client" />
/// <reference types="vite/types/importMeta.d.ts" />

import _ngrok, { type Config, type Listener } from '@ngrok/ngrok'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv, type Plugin } from 'vite'
import tsChecker from 'vite-plugin-checker'
import svgr from 'vite-plugin-svgr'
import tsconfigPaths from 'vite-tsconfig-paths'

const ngrok = (options?: Config | string) =>
  ({
    name: 'ngrok',
    configureServer({ config, httpServer }) {
      let listener: Listener
      httpServer?.on('listening', async () => {
        const address = httpServer.address()
        if (listener || !address || typeof address === 'string') return

        listener = await _ngrok.forward({
          addr: address.port,
          ...(typeof options === 'string' ? { authtoken: options } : !options ? { authtoken_from_env: true } : options),
        })

        const url = listener.url()
        if (!url) return

        if ('allowedHosts' in config.server && Array.isArray(config.server.allowedHosts)) {
          config.server.allowedHosts.push(new URL(url).hostname)
        }

        // Add your fetch request here
        try {
          // await fetch('http://localhost:1487/set-url', {
          //   method: 'POST',
          //   headers: {
          //     'Content-Type': 'application/json',
          //   },
          //   body: JSON.stringify({ url }),
          // })
          config.logger.info(`Webapp updated with new URL ${url}`)
        } catch (error) {
          config.logger.warn(`Error setting tunnel URL ${error}`)
        }
      })

      // Clean up ngrok when server closes
      httpServer?.on('close', async () => listener?.close())
    },
  }) satisfies Plugin

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const { VITE_NGROK_TOKEN, VITE_NGROK_DOMAIN } = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [
      react(),
      svgr(),
      tsconfigPaths(),
      tsChecker({
        typescript: { tsconfigPath: './tsconfig.app.json' },
        eslint: { useFlatConfig: true, lintCommand: 'eslint "./src/**/*.{ts,tsx}"' },
        overlay: { initialIsOpen: false, position: 'br' },
      }),
      !!VITE_NGROK_TOKEN && !!VITE_NGROK_DOMAIN && ngrok({ authtoken: VITE_NGROK_TOKEN, domain: VITE_NGROK_DOMAIN }),
      tailwindcss(),
    ],
    server: {
      allowedHosts: true as never,
      proxy: {
        // Prevent Vite from proxying API-like paths
        '/api': {
          target: 'http://localhost:8080',
          changeOrigin: true,
        },
      },
    },
  }
})
