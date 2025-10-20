// postcss.config.js (ES Module 형식으로 Vite와 완벽 호환)
export default {
  plugins: {
    'tailwindcss/nesting': {}, // 최신 Tailwind/PostCSS 설정 추가
    tailwindcss: {},
    autoprefixer: {},
    // @tailwindcss/postcss 설치는 이미 npm install -D 명령으로 했으므로 config에는 포함하지 않음
  },
}