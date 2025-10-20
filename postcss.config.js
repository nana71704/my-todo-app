export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
// postcss.config.js (최종 형태 예시)
module.exports = {
  plugins: [
    require('tailwindcss'),
    require('autoprefixer'),
    require('@tailwindcss/postcss') // 이 부분을 추가/확인
  ],
};