# 그래프 스케일 탐구자 개선 계획

- 작성일: 2026-08-22
- 상태: 사용자 승인 완료, 구현·검증 완료
- 대상: `graph-scale-investigator` 현재 `main`
- 범위: 코드, 데이터 모델, 학습 내용, 판정 흐름, UI/UX, 접근성, 테스트, 문서
- 제외: 백엔드·인증 추가, 외부 서비스 변경, 커밋·푸시·배포

## 목표

학생이 그래프의 축·눈금·단위를 실제 값과 연결해서 판단하고, 근거를 남긴 뒤 축을 수리할 수 있도록 한다. 화면의 시각적 강조가 정답을 미리 알려 주거나, 렌더링 오류가 잘못된 개념을 가르치지 않도록 데이터부터 결과 화면까지 계약을 일치시킨다.

## 디자인 방향

### Visual thesis

교실 탐구 노트처럼 차분하고 명료한 화면을 유지하되, 그래프와 근거 문장이 첫 화면의 시각적 중심이 되게 한다. 장식보다 축·값·학생의 판단을 우선한다.

### Content plan

1. 시작 화면: 학습 목표, 추천 첫 미션, 간단한 그래프 단서
2. 미션 화면: 그래프 관찰 → 값 확인 → 근거 설명 → 축 수리
3. 결과 화면: 선택·근거·수리 결과를 요약하고 다음 학습 행동 제시
4. 업데이트 내역: 개발일과 개선 내용을 짧게 기록

### Interaction thesis

1. 미션별로 필요한 선택지만 단계적으로 노출한다.
2. 중요한 다음 행동에는 기존 `gi-pulse`를 사용하되, 정답 힌트처럼 보이지 않게 한다.
3. `prefers-reduced-motion`에서는 자동 스크롤과 장식 애니메이션을 즉시 동작으로 바꾼다.

## 구현 순서

### 1단계 — P0: 데이터·렌더링 계약 수정

- [x] 기준 단위와 표시 단위를 분리하고, 그래프별 표시 값을 변환한다.
- [x] m3의 SVG, 값표, 설명문, 차이값, ARIA 문장이 같은 변환 결과를 사용하게 한다.
- [x] `tickValues`와 `labeledTickValues`를 분리해 m2의 전체 눈금선과 선택적 숫자 라벨을 독립적으로 렌더링한다.
- [x] 단위·라벨·눈금 범위를 함께 검증한다.

주요 대상:

- `src/types.ts`
- `src/data/graphCases.ts`
- `src/lib/unitConvert.ts`
- `src/lib/graphScale.ts`
- `src/lib/graphValidation.ts`
- `src/features/graph-investigator/InvestigationChart.tsx`
- `src/features/graph-investigator/ValueTable.tsx`
- `src/features/graph-investigator/AxisRepairPanel.tsx`

### 2단계 — P1: 학습 흐름·판정·미션별 상호작용

- [x] 학생 화면의 그래프 제목을 `그래프 A/B`로 중립화한다.
- [x] 미션별 응답 유형을 정의한다: 강조 비교, 눈금 읽기, 단위 비교, 목적 선택.
- [x] m2의 동점 응답을 지원한다.
- [x] m5의 목적·그래프 유형 선택을 구현하거나, 현재 MVP에 없는 문구를 제거한다. 이번 계획에서는 구현을 우선한다.
- [x] `graphValidation.ts`의 판정 결과를 실제 피드백과 결과 화면에 연결한다.
- [x] 근거·설명·축 수리 단계의 진행 조건을 미션 유형에 맞게 강화한다.
- [x] 긴 근거 입력이 모바일 화면 폭을 늘리지 않도록 제한한다.

주요 대상:

- `src/types.ts`
- `src/data/graphCases.ts`
- `src/features/graph-investigator/MissionScreen.tsx`
- `src/features/graph-investigator/GraphComparePanel.tsx`
- `src/features/graph-investigator/EvidencePanel.tsx`
- `src/features/graph-investigator/useInvestigationState.ts`
- `src/features/graph-investigator/ResultCard.tsx`

### 3단계 — P2: UI·접근성·유지보수성

- [x] 모든 핵심 인터랙션의 최소 터치 영역을 44px로 맞춘다.
- [x] 일반 텍스트·선택 상태의 색상 대비를 WCAG AA 기준으로 조정한다.
- [x] reduced-motion에서 부드러운 자동 스크롤을 사용하지 않는다.
- [x] 모바일 단계 표시를 `현재 단계/전체 단계`와 함께 제공한다.
- [x] SVG pattern ID를 차트별로 고유하게 만든다.
- [x] 1,251줄 CSS를 기능별 파일로 분리하고 각 파일을 500줄 이하로 유지한다.
- [x] 렌더링 중 상태 변경과 사용되지 않는 상태/함수를 정리한다.
- [x] 시작 화면에 학습 내용을 설명하는 작은 그래프 시각 앵커와 추천 첫 미션을 배치한다.

주요 대상:

- `src/styles/graph-investigator.css`
- `src/features/graph-investigator/GraphInvestigatorApp.tsx`
- `src/features/graph-investigator/MissionScreen.tsx`
- `src/features/graph-investigator/InvestigationChart.tsx`
- `src/features/graph-investigator/StartScreen.tsx`

### 4단계 — 테스트·문서·기록

- [x] m2 눈금, m3 단위 변환, m5 목적 선택의 회귀 테스트를 추가한다.
- [x] 근거 없음·동점·초기화·축 수리 미제출 경로를 테스트한다.
- [x] 긴 입력, 44px 터치 영역, reduced-motion CSS 경로, 중복 ID를 브라우저·정적 점검한다.
- [x] lint/typecheck/build 명령과 GitHub Actions 도입을 검토하고, 기존 lint 기준이 없는 상태에서 typecheck/test/build와 CI 최소 구성을 추가한다.
- [x] README의 테스트 수와 사용법을 최신화한다.
- [x] 기존 MVP 계획 문서를 역사 문서 또는 현재 상태 문서로 명확히 표시한다.
- [x] 앱 내부 업데이트 내역에 2026-08-01, 2026-08-06 및 이번 개선을 기록한다.
- [x] 피드백 문구 오탈자를 수정한다.

주요 대상:

- `test/dataIntegrity.test.ts`
- `test/graphScale.test.ts`
- `test/uiFlow.test.tsx`
- `README.md`
- `2026-07-27-graph-scale-investigator-mvp.md`
- `src/features/graph-investigator/StartScreen.tsx`
- `src/data/feedbackRules.ts`
- `package.json`
- `.github/workflows/test.yml`

## 불변 조건

- 기존 미션 데이터의 교육 의도와 한국어 학습자 흐름을 유지한다.
- 기준 값과 표시 값의 의미를 혼동하지 않는다.
- 학생에게 정답을 제목·색상·상태 문구로 선노출하지 않는다.
- 서버·인증·실명 수집을 추가하지 않는다.
- 핵심 버튼에는 기존 `gi-pulse` 강조를 유지하되, reduced-motion과 키보드 사용을 보장한다.
- 사용자가 작성한 기존 변경은 보존하고, 이번 작업 범위의 파일만 수정한다.

## 검증 계획

1. 정적 확인: 타입 검사, 테스트, 빌드
2. 집중 테스트: m2/m3/m5 데이터·판정·상태 흐름
3. 브라우저 확인: 데스크톱 1280px, 모바일 375px, 실제 미션 진행
4. 접근성 확인: 키보드 포커스, 44px 영역, 대비, reduced-motion, ARIA
5. 회귀 확인: 전체 테스트, 새로 생성된 dist asset, 콘솔 오류, 모바일 가로 넘침
6. 최종 diff 리뷰: 계획 대비 누락·범위 이탈·문서 기록 확인

## 기록 규칙

- 각 단계가 끝날 때 이 문서의 체크박스와 `구현 로그`를 갱신한다.
- 실패한 검증과 수정 이유를 짧게 기록한다.
- 현재 프로젝트의 버전 표기는 `0.1.0`이므로, 별도 릴리스 요청이 없으면 버전 번호는 변경하지 않는다.
- 배포는 이번 승인 범위에 포함하지 않으며, 구현·검증 완료 후 별도 승인 대상으로 남긴다.

## 구현 로그

| 단계 | 상태 | 기록 |
| --- | --- | --- |
| 계획 문서 | 완료 | 사용자 승인 개선안을 실행 계획으로 기록 |
| P0 데이터·렌더링 | 완료 | 기준/표시값 변환, 전체 눈금선·라벨 분리, m2/m3 회귀 테스트 반영 |
| P1 학습 흐름·판정 | 완료 | 동점·목적 선택·근거·설명·축 수리 게이트와 결과 카드 연결 |
| P2 UI·접근성·구조 | 완료 | 44px 터치 영역, 대비, reduced-motion, 고유 SVG ID, CSS 기능별 분리 반영 |
| 테스트·문서 | 완료 | 70개 테스트, typecheck/build, GitHub Actions, README·MVP 문서·업데이트 내역 갱신 |

## 계획 대비 검토

구현 완료 후 각 단계의 완료 여부, 의도적인 범위 변경, 남은 위험을 이 문서에 기록한다.

- 완료: 계획된 P0/P1/P2와 테스트·문서 작업을 모두 반영했다.
- 검증: `bun run check` 성공(타입 검사, Vitest 70개, production build), Playwright 데스크톱·375px 모바일 실제 흐름 확인.
- 브라우저 확인: m2 전체 눈금선·동점 선택·축 수리, m3 cm 표시값, m5 목적/차트 유형 선택, 긴 설명 입력의 모바일 가로 넘침, 고유 SVG ID, 콘솔 경고·오류를 점검했다. reduced-motion은 CSS 조건 경로와 자동 스크롤 분기 코드를 정적으로 확인했다.
- 의도적 제외: 백엔드·인증·외부 서비스, 커밋·푸시·배포는 승인 범위에서 제외했다. 따라서 공개 Pages 주소는 별도 배포 전까지 기존 배포 상태를 유지한다.
- 남은 위험: 이번 작업은 기존 MVP의 정적 학습 앱 범위를 유지했으며, 실제 학생 수업 관찰과 배포 후 CDN 자산 확인은 별도 배포/현장 QA 단계에서 수행해야 한다.
