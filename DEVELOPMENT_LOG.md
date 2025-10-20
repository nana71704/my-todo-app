# 개발 일지 (DEVELOPMENT_LOG)

## 프로젝트 개요
- **프로젝트명:** 개인 맞춤형 To-Do 체크리스트 웹 애플리케이션
- **개발 기간:** [제출 마감일까지의 기간 명시]
- **개발 목표:** Gemini CLI를 활용하여 CRUD 기능 및 핵심 기능을 갖춘 React/Tailwind 기반 To-Do 앱 구현
- **평가 목표:** AI 활용 커밋 5개 이상, Git 커밋 15개 이상, 기능 완성도 90% 이상

---

## **Week 1 (2025-10-20)**

### **Day 1 - 환경 설정 및 Tailwind CSS 설정 완료**

#### **1. 초기 계획 수립 및 와이어프레임 요청 (AI 활용 1회)**

**작업 내용:** 프로젝트의 초기 기능 정의 및 와이어프레임 초안 작성.

**Gemini CLI 사용 프롬프트 (1):**
사용자가 마감일, 카테고리, 우선순위를 설정하고 CRUD 기능이 포함된 To-Do 앱의 와이어프레임을 마크다운으로 작성해줘. Tailwind CSS를 사용한다고 가정하고 스타일 가이드도 포함해줘.

**결과 및 수정 사항:**
- Gemini가 To-Do 앱 와이어프레임과 스타일 가이드를 생성해 주었으며, 이를 **`wireframe.md`** 파일로 저장하고 `README.md`의 초기 초안에 활용함.

**AI 활용:**
- **AI 활용 구체성:** 프로젝트의 핵심 요구사항을 반영한 초기 와이어프레임을 AI에 요청하여 기획 및 디자인 초안 수립 시간을 단축함.

---

#### **2. Vite 개발 환경 설정 중 오류 해결**

**작업 내용:** React 개발 환경 설정을 위해 Vite를 사용하여 프로젝트 초기화.

**도전 과제 및 문제 해결 (학습 내용 획득):**
- **문제 1:** `npx create-vite . --template react` 실행 시 **"Current directory is not empty"** 오류 발생. [참고: image\_3bf966.png]
- **해결:** 과제 제출 파일을 유지하기 위해 옵션 중 **`Ignore files and continue`**를 선택하여 해결함.
- **문제 2:** Git 저장소 초기화 후 `git commit` 시 **`fatal: not a git repository`** 오류 발생.
- **해결:** 작업 폴더(`my-todo-app`)로 돌아온 후, **`git init`**을 다시 실행하고 첫 번째 커밋을 완료함.

---

#### **3. Tailwind CSS 설치 및 설정 완료 (AI 활용 2회)**

**작업 내용:** Tailwind CSS, PostCSS, Autoprefixer 설치 및 설정 파일 생성 (`tailwind.config.js`, `postcss.config.js`).

**Gemini CLI 사용 프롬프트 (2):**
Vite와 React 프로젝트에 Tailwind CSS를 설치하고 설정하는 전체 단계를 알려줘. 필요한 설정 파일...을 생성해줘.

**도전 과제 및 문제 해결 (AI 활용 구체성 강조):**
- **문제:** `npx tailwindcss init -p` 실행 시 **`npm error could not executeable to run`** 오류 발생. (npm 명령 실행 문제) [참고: image\_3b8c10.png]
- **해결 (AI 협업):** Gemini CLI가 오류를 감지하고 **실행 파일을 직접 호출**하는 명령(`node_modules/.bin/tailwindcss init -p`)으로 설정을 완료하여 오류를 우회함. [참고: image\_3b88a7.png, image\_3b80ae.png]
- **AI 활용 구체성:** 개발 환경 설정 중 발생한 복잡한 npm 실행 오류를 **Gemini가 스스로 진단하고 해결 방안을 제시**하여 개발이 중단되는 것을 막았음. 이 과정이 AI 협업 개발의 핵심 사례가 됨.

---

#### **4. Git 커밋 히스토리 (현재까지)**
- `chore: Initial project setup and documents`
- `chore: Add Vite and Node.js setup files`
- `feat: Setup Tailwind CSS configuration (AI-assisted, NPM error resolved)`
- 'feat: Implement TodoForm with core features (deadline, category, priority)' 
---
### **4. Create 기능 구현 (핵심 기능 3가지 포함)**
//... (이전 안내에서 제시된 Create 기능 관련 상세 내용, 프롬프트, AI 활용 구체성 기록)