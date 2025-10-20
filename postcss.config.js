// postcss.config.js (Vite 프로젝트에서 가장 안정적인 최종 표준 형식)
export default {
  plugins: {
    'postcss-import': {}, // Import 구문을 사용한다면 필요
    'tailwindcss/nesting': {}, // 설치한 패키지를 Tailwind가 인식하도록 도와줍니다.
    tailwindcss: {},
    autoprefixer: {},
  },
}