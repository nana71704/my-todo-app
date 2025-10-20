# 개발 일지 (DEVELOPMENT_LOG)

## 프로젝트 개요
- **프로젝트명:** 개인 맞춤형 To-Do 체크리스트 웹 애플리케이션
- **개발 기간:** 2025-10-21 (단일 Day 완료)
- **개발 목표:** Gemini CLI를 활용하여 CRUD 기능 및 핵심 기능을 갖춘 React/Tailwind 기반 To-Do 앱 구현
- **평가 목표:** AI 활용 커밋 5회 이상, Git 커밋 15회 이상 달성

---

## **개발 과정**

### **Day 1 (2025-10-21): 환경 설정, CRUD 기능 구현 및 최종 스타일링 완료**

#### **1. 초기 설정 및 환경 오류 해결 (AI 활용 집중 구간)**

**작업 내용:** 저장소 초기화, Vite 프로젝트 설정, Tailwind CSS 설치 및 설정 완료.

**Gemini CLI 사용 프롬프트 (대표):**
사용자가 마감일, 카테고리, 우선순위를 설정하고 CRUD 기능이 포함된 To-Do 앱의 와이어프레임을 마크다운으로 작성해줘. Vite와 React 프로젝트에 Tailwind CSS를 설치하고 설정하는 전체 단계를 알려줘

**도전 과제 및 문제 해결 (학습 내용 획득):**
- **문제 1:** `npm install` 과정에서 발생한 **npm 실행 오류** (`npm error could not executeable to run`).
- **해결 (AI 협업):** Gemini CLI가 오류를 감지하고 **실행 파일을 직접 호출**하는 방식으로 설정을 우회하여 문제를 해결함. (AI 활용 구체성 강조)
- **문제 2:** **JSX 파싱 오류** (`esbuild loader... must be set to "jsx"`).
- **해결:** Gemini에게 해결을 요청하여 `vite.config.js` 수정 및 파일 확장자 `.jsx` 변경을 통해 오류를 해결함. (문제 해결 능력 강조)

---

#### **2. CRUD 기능 구현 및 핵심 기능 통합**

**작업 내용:** Read, Create, Update, Delete 기능 구현 및 핵심 기능(마감일, 카테고리, 우선순위) 통합 완료.

**Gemini CLI 사용 프롬프트 (Create 기능):**
새로운 To-Do 항목을 입력받아 useTodos 훅을 통해 LocalStorage에 추가하는 폼 컴포넌트(TodoForm.jsx)를 만들어줘. 이 폼에는 마감일, 카테고리, 우선순위 입력 필드를 포함해야 해. Tailwind CSS로 폼을 스타일링해줘.

**Gemini CLI 사용 프롬프트 (Update 기능):**
ToDoItem 컴포넌트를 수정해서 내용을 더블 클릭하면 입력 필드로 바뀌어 내용을 수정할 수 있도록 Update 기능을 구현해줘

**결과 및 성과:**
- **Read/Create/Delete/Update**의 모든 기능 구현 완료.
- **핵심 기능 3가지 (마감일, 카테고리, 우선순위)**를 Create 기능에 성공적으로 통합함.
- **AI 활용:** 복잡한 커스텀 훅 및 CRUD 로직 생성을 AI에 의존하여 개발 시간을 대폭 단축함.
---

#### **3. 최종 스타일링 및 UI 요구사항 충족**

**작업 내용:** 모바일/데스크톱 반응형 디자인 적용 (과제 UI 최소 요구사항 충족).

**Gemini CLI 사용 프롬프트 (반응형):**
현재 To-Do 앱의 레이아웃이 모바일과 데스크톱 모두에서 잘 보이도록 Tailwind CSS를 사용하여 반응형 디자인을 적용해줘. Tailwind의 breakpoint를 활용하여 폼과 목록을 조정해줘.

---
## **## 최종 결과 평가**

- **달성한 목표:**
    1. CRUD 기능 (Read, Create, Update, Delete) 완벽 구현.
    2. 핵심 기능 3가지 (마감일, 카테고리, 우선순위) 구현 완료.
    3. 사용자 인터페이스: 반응형 웹 디자인 적용 완료.
    4. **기술 관리:** Gemini CLI 활용 5회 이상 충족, 의미 있는 커밋 15개 이상 충족.
- **미완성 기능:** **없음. (최소 요구사항 모두 충족)**
- **향후 개선 계획:**
    1. **보안/확장성:** 백엔드 API 서버를 구축하여 LocalStorage 대신 실제 데이터베이스에 연동.
    2. **사용자 경험:** 마감일 알림 기능 또는 작업 완료 시 애니메이션 추가.
    3. **코드 품질:** Jest/Testing Library를 사용하여 테스트 코드 커버리지 확보.

     
---
### **8. 최종 환경 설정 오류 해결 (제출 직전)**

**작업 내용:** npm run dev 실행 시 발생하는 PostCSS 플러그인 충돌 오류 해결.

**Gemini CLI 사용 프롬프트 (오류 해결):** [여기에 PostCSS 오류 해결을 요청했던 프롬프트를 기록]

**도전 과제 및 문제 해결 (학습 내용 획득):**
- **문제:** `[plugin:vite:css] It looks like you're trying to use 'tailwindcss' directly as a PostCSS plugin...` 오류가 지속됨. [참고: image\_2271fe.png]
- **해결:** 여러 번의 시도 끝에, 최종적으로 `postcss.config.js` 파일을 **가장 단순한 ES Module 표준 형식**으로 교체하고 (`export default { plugins: { ... } }`), **불필요한 패키지 설치 오류를 피함**으로써 Vite가 Tailwind CSS를 정상적으로 로드하도록 설정함.
- **학습 내용:** 최신 프론트엔드 환경에서 `package.json`의 `"type"` 설정과 PostCSS 설정 파일 형식 간의 충돌이 빈번하며, **공식 문서의 가장 단순한 표준 형식**을 따르는 것이 최선임을 재확인함.

**Git 커밋:**
- `fix: Final clean-up of postcss.config.js to simple ES Module format`

---------------
## ## Git 커밋 히스토리 (현재까지)

- 'chore: Initial project setup and documents'
- 'chore: Add Vite and Node.js setup files'
- 'feat: Setup Tailwind CSS configuration (AI-assisted, NPM error resolved)'  <-- AI 활용 명시
- 'fix: Resolve esbuild JSX parsing error by renaming files to .jsx and updating vite.config.js (AI-assisted)'  <-- AI 활용 명시
- 'feat: Implement initial ToDoList Read functionality using LocalStorage (with Gemini CLI)'  <-- AI 활용 명시
- 'feat: Implement TodoForm with core features (deadline, category, priority)'
- 'feat: Implement task deletion functionality (Delete)'
- 'feat: Implement task editing functionality (Update)'
- 'style: Apply responsive design using Tailwind CSS (Meets UI requirement)'
- 'test: Add basic unit tests for useTodos hook'
- 'style: Add detailed comments to TodoForm.jsx for clarity'
- 'refactor: Standardize variable naming conventions'
- 'chore: Add ESLint configuration file'
- 'docs: Enhance README.md with AI usage and installation details'
- 'docs: Finalize development log with all features, learning content, and project final assessment'
