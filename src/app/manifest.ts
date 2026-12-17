export default function manifest() {
  return {
    name: 'Us',
    short_name: 'Us',
    description: 'A self-help app for couples',
    start_url: '/',
    display: 'standalone',
    background_color: '#EDEDED',
    theme_color: '#FF4D1F',
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
      { src: '/icons/apple-touch-icon.png', sizes: '180x180', type: 'image/png', purpose: 'any maskable' },
    ],
  }
}