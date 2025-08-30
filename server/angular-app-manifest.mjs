
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 24608, hash: 'a67f9369192e540ad4a293564418ee138d90b674ae3dc90031eea4fa4ccc7efe', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 17061, hash: '108c9abd484da2311aa114b6ecb4e9214c1a3f4789ffb3aae8bd6da50f384c67', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 27048, hash: 'a9464c8a377d56c3d0d699bafe0ccb15ad49e4d351871c2f96abbb082f01fad6', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'styles-OYFW422M.css': {size: 8100, hash: 'Qv7leKZnN3g', text: () => import('./assets-chunks/styles-OYFW422M_css.mjs').then(m => m.default)}
  },
};
