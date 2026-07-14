# ✦ WisdomWave — 반응형 CRUD 명언 생성기

> 바이브코딩 입문 프로젝트 | Vanilla JS + CSS3 | 3-파일 구성

---

## 📖 프로젝트 개요

매일 새로운 명언으로 영감을 주는 **반응형 웹 애플리케이션**입니다.  
내장된 20개의 명언을 무작위로 출력하고, 사용자가 직접 명언을 추가·삭제·즐겨찾기·공유할 수 있습니다.

**바이브코딩 입문자**를 위해 외부 라이브러리·빌드 도구 없이 순수 HTML/CSS/JS 3파일만으로 구성되었습니다.

---

## ✨ 주요 기능

### 📜 명언 출력
| 기능 | 설명 |
|------|------|
| 무작위 출력 | `Math.random()` 기반, 연속 중복 방지 알고리즘 내장 |
| 기본 명언 20개 | 동서양 위인들의 엄선된 명언 |
| 페이드인 애니메이션 | 명언 전환 시 부드러운 CSS 애니메이션 |
| 카테고리 표시 | 삶, 도전, 성공, 행복, 지혜, 관계, 창의 등 |

### 🗂️ CRUD 관리 (LocalStorage)
| 기능 | 설명 |
|------|------|
| **Create** | 명언 + 저자 + 카테고리 입력으로 새 명언 추가 |
| **Read** | "내 명언" 탭에서 최신 순 목록 확인 |
| **Delete** | 개별 명언 삭제 (슬라이드 아웃 애니메이션) |
| 중복 검사 | 동일 내용·저자의 명언 재등록 방지 |
| 영구 저장 | 브라우저 재시작 후에도 localStorage로 유지 |

### ⭐ 즐겨찾기
- ♡ 버튼으로 기본·사용자 명언 모두 즐겨찾기 가능
- 전용 탭에서 모아보기
- localStorage에 영구 저장

### 🔗 복사 & 공유
| 방법 | 동작 |
|------|------|
| 📋 복사 | Clipboard API (미지원 시 execCommand fallback) |
| 🔗 공유 | 모바일 HTTPS → Web Share API / 그 외 → 공유 모달 |
| Twitter/X | twitter.com/intent/tweet 딥링크 |
| Facebook | facebook.com/sharer 딥링크 |
| Threads | threads.net/intent/post 딥링크 |
| LINE | social-plugins.line.me/lineit/share 딥링크 |

> **KakaoTalk 직접 공유**: Kakao SDK + 앱 등록이 필요하여 LINE으로 대체 (아래 '알려진 제한사항' 참고)

### 🎨 UI/UX
- **다크모드**: 시스템 설정(prefers-color-scheme) 자동 감지 + 수동 토글
- **반응형**: 모바일 퍼스트, 480px 이하 최적화
- **글래스모피즘**: backdrop-filter: blur() 기반 반투명 카드
- **접근성**: Skip 링크, ARIA 속성, role, aria-live 실시간 알림

---

## ⌨️ 키보드 단축키

> 입력 필드에 포커스가 없을 때 작동합니다.

| 키 | 동작 |
|----|------|
| Space / N | 새 명언 불러오기 |
| C | 클립보드에 복사 |
| F | 즐겨찾기 토글 |
| S | 공유 모달 열기 |
| ← / → | 탭 간 이동 (탭에 포커스된 상태) |
| Escape | 공유 모달 닫기 |
| Enter / Space | 카드에 포커스 시 새 명언 |

---

## 📁 파일 구조

```
wisdom_20260714/
├── index.html   # 마크업 구조 + ARIA 접근성 속성
├── style.css    # 디자인 시스템 (CSS 변수, 반응형, 애니메이션)
├── app.js       # 비즈니스 로직, CRUD, 공유, 키보드 핸들러
└── README.md    # 이 문서
```

### 파일별 역할 요약

#### index.html
- Semantic HTML5 (`<header>`, `<main>`, `<section>`, `<footer>`, `<blockquote>`, `<cite>`)
- WAI-ARIA: role, aria-label, aria-live, aria-pressed, aria-modal, aria-selected
- Skip 링크 → 스크린 리더 지원
- Tab panel 패턴 (role="tablist", role="tab", role="tabpanel")
- 공유 모달 다이얼로그 (role="dialog", aria-modal="true")

#### style.css
- CSS Custom Properties (`:root` 변수) — 라이트/다크 테마 토큰
- `@media (prefers-color-scheme: dark)` — 시스템 다크모드 자동 전환
- `[data-theme="dark/light"]` — 수동 다크모드 토글
- `@media (prefers-reduced-motion: reduce)` — 움직임 민감 사용자 배려
- `clamp()` — 유동형 폰트 크기
- `backdrop-filter: blur()` — 글래스모피즘 효과
- CSS @keyframes — fadeInUp, textFadeIn, toastIn/Out, slideUpModal

#### app.js
- `'use strict'` 선언 — 엄격 모드
- `DEFAULT_QUOTES[]` — 20개 기본 명언 데이터
- `state{}` — 중앙 상태 객체 (단방향 데이터 흐름)
- `DOM{}` — DOM 참조 캐싱 (반복 쿼리 방지, 성능 최적화)
- `lsGet() / lsSet()` — LocalStorage 래퍼 (오류 처리·쿼터 초과 대응)
- Clipboard API + execCommand fallback
- Web Share API + 모달 fallback
- 포커스 트랩 (Tab 키 모달 내 순환)

---

## 🚀 실행 방법

### 방법 1 — 파일 직접 열기 (가장 간단)
```
index.html 파일을 더블 클릭 → 기본 브라우저로 열림
```
> ⚠️ `file://` 프로토콜에서는 Clipboard API 일부 제한됩니다.
> 모달 공유(SNS 딥링크)와 execCommand 복사 fallback은 정상 동작합니다.

### 방법 2 — 로컬 서버 실행 (권장)
```bash
# Python 3
python -m http.server 5500

# Node.js
npx serve .

# VS Code: Live Server 확장 → 우클릭 → "Open with Live Server"
```
브라우저에서 `http://localhost:5500` 접속

---

## 🧪 테스트 권장사항

### 수동 기능 테스트 체크리스트

#### 기본 동작
- [ ] 페이지 첫 로드 시 명언이 표시되는가?
- [ ] **새 명언** 버튼 클릭 시 다른 명언이 나타나는가?
- [ ] 연속 클릭 시 같은 명언이 연속으로 나오지 않는가? (중복 방지)
- [ ] 명언 카드에 페이드인 애니메이션이 동작하는가?

#### CRUD
- [ ] 명언 추가 — 정상 입력 시 저장되고 "내 명언" 탭에 표시되는가?
- [ ] 명언 추가 — 빈 값 제출 시 오류 메시지가 표시되는가?
- [ ] 명언 추가 — 4자 이하 제출 시 오류 메시지가 표시되는가?
- [ ] 명언 추가 — 동일 명언 중복 등록 시 차단되는가?
- [ ] 명언 삭제 — ✕ 클릭 시 슬라이드 아웃 후 목록에서 제거되는가?
- [ ] 페이지 새로고침 후 추가한 명언이 유지되는가? (localStorage)

#### 즐겨찾기
- [ ] ♡ 클릭 시 ♥ (빨간색 활성화)로 변경되는가?
- [ ] "즐겨찾기" 탭에 추가된 명언이 표시되는가?
- [ ] 페이지 새로고침 후 즐겨찾기가 유지되는가?
- [ ] 즐겨찾기된 명언 삭제 시 즐겨찾기 탭에서도 제거되는가?

#### 복사 & 공유
- [ ] **복사** 버튼 — 클립보드에 복사 후 토스트가 나타나는가?
- [ ] **공유** 버튼 — 공유 모달이 열리는가?
- [ ] 모달 내 **텍스트 복사** 버튼이 동작하는가?
- [ ] SNS 딥링크가 새 탭에서 올바른 페이지로 이동하는가?
- [ ] 모달 외부 클릭 / Escape 키로 모달이 닫히는가?

#### 다크모드
- [ ] 🌙 버튼 클릭 시 다크/라이트 전환이 적용되는가?
- [ ] OS 다크모드 설정 변경 시 자동으로 따라가는가?
- [ ] 새로고침 후 마지막 선택한 테마가 유지되는가?

#### 키보드 접근성
- [ ] Tab 키만으로 모든 버튼에 접근 가능한가?
- [ ] Space 키로 새 명언이 나타나는가?
- [ ] C 키로 복사, F 키로 즐겨찾기, S 키로 공유 모달이 열리는가?
- [ ] 공유 모달 열린 상태에서 Tab이 모달 내부에서만 순환하는가? (포커스 트랩)
- [ ] Escape 키로 모달이 닫히는가?

### 브라우저 호환성 테스트

| 브라우저 | 버전 | Clipboard API | Web Share API | 권장 |
|---------|------|:---:|:---:|:---:|
| Chrome  | 89+  | ✅ | ⚠️ 모바일만 | ✅ |
| Firefox | 90+  | ✅ | ❌ 미지원 | ✅ |
| Safari  | 14+  | ✅ | ✅ iOS/macOS | ✅ |
| Edge    | 91+  | ✅ | ⚠️ 제한적 | ✅ |

> Web Share API 미지원 환경 → 자동으로 공유 모달 fallback 실행됩니다.

### 반응형 테스트 뷰포트

```
모바일 S  : 320px
모바일 M  : 375px  ← 기본 테스트 기준
모바일 L  : 428px
태블릿    : 768px
데스크톱  : 1280px+
```
> Chrome DevTools → Ctrl+Shift+M 으로 반응형 에뮬레이터 실행

### Lighthouse 감사 (권장 목표)

로컬 서버 실행 후 Chrome DevTools → **Lighthouse** 탭:

| 항목 | 목표 점수 |
|------|-----------|
| Performance | ≥ 90 |
| Accessibility | ≥ 90 |
| Best Practices | ≥ 90 |
| SEO | ≥ 90 |

```bash
# 실행 방법
npx serve .
# → http://localhost:3000 → F12 → Lighthouse → "Analyze page load"
```

### 스크린 리더 테스트 (선택)

| 도구 | 플랫폼 |
|------|--------|
| NVDA (무료) | Windows |
| VoiceOver | macOS / iOS (기본 내장) |
| TalkBack | Android (기본 내장) |

체크 포인트:
- aria-live="polite" 영역 — 명언 변경 시 낭독되는가?
- 버튼 aria-label — "새 명언 보기", "즐겨찾기에 추가" 등 낭독되는가?
- 모달 열릴 때 포커스가 닫기 버튼으로 이동하는가?

---

## 🛠️ 기술 스택

| 분류 | 기술 |
|------|------|
| 마크업 | HTML5 Semantic + WAI-ARIA |
| 스타일 | Vanilla CSS3 (Custom Properties, Grid, Flexbox) |
| 로직 | Vanilla JavaScript ES2020 (async/await) |
| 저장소 | Web Storage API (localStorage) |
| 폰트 | Google Fonts — Outfit, Noto Serif KR |
| 공유 | Web Share API + Clipboard API |
| 빌드 도구 | **없음** (Zero-dependency) |

---

## ⚠️ 알려진 제한사항

### KakaoTalk 직접 공유 불가
KakaoTalk 공유는 **Kakao JavaScript SDK + 앱 등록**이 필요합니다.  
URL scheme 방식은 동작하지 않으며 KakaoStory 서비스도 사실상 종료되었습니다.  
→ **LINE 공유**로 대체 구현 (동일한 URL scheme 방식으로 정상 동작)

KakaoTalk 지원이 필요한 경우:
1. https://developers.kakao.com 에서 앱 등록
2. JavaScript SDK 로드 (`kakao.min.js`)
3. `Kakao.Share.sendDefault()` API 사용

### Clipboard API — file:// 제한
`file://` 프로토콜에서 Clipboard API는 보안 정책으로 제한됩니다.  
`execCommand('copy')` fallback으로 대부분 동작하지만,  
완전한 동작을 위해 로컬 서버(`localhost`) 사용을 권장합니다.

### Web Share API — 데스크톱 제한
Web Share API는 주로 **모바일 브라우저**에서 지원됩니다.  
데스크톱 Chrome/Firefox에서는 자동으로 **공유 모달**로 fallback됩니다.

---

## 🗓️ 개발 이력

| 버전 | 내용 |
|------|------|
| v1.0 | 3파일 스캐폴딩, 기본 명언 20개, 무작위 출력, 다크모드 |
| v1.1 | LocalStorage CRUD (추가·삭제), 즐겨찾기, 탭 UI |
| v1.2 | 복사(Clipboard API), 공유(Web Share API) |
| v1.3 | 공유 모달 재설계 (SNS 딥링크, 포커스 트랩, 카카오→LINE 교체) |

---

## 📚 바이브코딩 학습 포인트

이 프로젝트를 통해 익힐 수 있는 핵심 개념들:

1. **CSS Custom Properties** — 테마 시스템의 기초
2. **LocalStorage CRUD** — 서버 없이 데이터 영구 저장
3. **Web API 활용** — Clipboard, Web Share, matchMedia
4. **WAI-ARIA** — 스크린 리더 대응 접근성 구현
5. **모달 패턴** — 포커스 트랩, Escape 닫기, aria-modal
6. **점진적 개선 (Progressive Enhancement)** — API fallback 전략
7. **상태 관리** — 단일 state 객체로 앱 흐름 제어

---

## 📄 라이선스

MIT License — 자유롭게 사용, 수정, 배포 가능합니다.

---

Made with ❤️ for 바이브코딩 입문자 | ✦ WisdomWave 2026
