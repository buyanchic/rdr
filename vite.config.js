import { defineConfig } from 'vite'

function standaloneHtml() {
  return {
    name: 'standalone-html',
    apply: 'build',
    generateBundle: {
      order: 'post',
      handler(_options, bundle) {
        const html = bundle['index.html']
        html.source = String(html.source)
          .replace(/<link rel="stylesheet"[^>]* href="\.\/([^"]+)">/g, (_tag, filename) => {
            const css = String(bundle[filename].source)
            delete bundle[filename]
            return '<style>' + css + '</style>'
          })
          .replace(/<script type="module"[^>]* src="\.\/([^"]+)"><\/script>/g, (_tag, filename) => {
            const js = bundle[filename].code.replace(/<\/script/gi, '<\\/script')
            delete bundle[filename]
            return '<script type="module">' + js + '</script>'
          })
      },
    },
  }
}

export default defineConfig({
  base: './',
  plugins: [standaloneHtml()],
  build: {
    assetsInlineLimit: Infinity,
    modulePreload: false,
    rollupOptions: {
      output: { inlineDynamicImports: true },
    },
  },
})
