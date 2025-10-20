// vite.config.js (최종 수정)
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite'; // 이 라인을 추가

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(), // 이 라인을 추가
  ],
  // 기존의 css: { postcss: { ... } } 섹션은 삭제합니다.
});
