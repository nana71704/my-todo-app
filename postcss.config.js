// postcss.config.js (최신 Tailwind CSS + CommonJS/Vite 호환 형식)
module.exports = {
  plugins: [
    require('tailwindcss'),
    require('autoprefixer'),
    // require('@tailwindcss/postcss') // Tailwind 3.x 버전부터는 이 라인이 불필요할 수 있습니다.
  ],
};