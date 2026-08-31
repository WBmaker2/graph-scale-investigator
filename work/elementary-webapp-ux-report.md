# Graph Scale Investigator 개선 결과 보고서

- 구현·검증일: 2026-08-31
- 모드: `full`
- 기준 문서: `elementary-webapp-ux-plan.md`, `elementary-webapp-ux-audit.md`, `elementary-webapp-ux-language-audit.md`, `elementary-webapp-ux-simulation-decision.md`
- 작업 범위: 로컬 코드·콘텐츠·디자인·UI·테스트 개선과 릴리스 검증
- 제외: VoiceOver, 외부 HVC 등록

## 실행 경로

```text
route=design-system
observed-statuses=ui-ux-pro-max:filesystem-only, design-system:runtime-available, impeccable:runtime-available, product-design:audit:runtime-available, design-review:runtime-available, qa:runtime-available, built-in:built-in
action=continue
fallback-reason=앞선 후보가 현재 턴에 runtime-available이 아니어서 첫 fallback을 선택했습니다.
```

- 전체 점검과 학습자 관점 판정: `elementary-webapp-ux-orchestrator`
- UI 토큰·상태 일관성: `design-system`
- 기존 구조 보존 개선: `redesign-existing-projects`
- 그래프 표현 계약: `build-web-data-visualization:data-visualization`
- 실제 브라우저 회귀: `playwright`
- 실제 코딩: 프로젝트 지침에 따라 `gpt-5.6-luna` 구현 에이전트
- 주 에이전트 역할: 계획, 정적 리뷰, 보완 지시, 독립 검사, 브라우저 수용 검증

## 결과 한눈에 보기

```text
기준선 71/100 · P1 3건
        │
        ├─ 첫 예상과 최종 판단 분리
        ├─ 목적·그래프 종류 정답 게이트
        ├─ 무효 축 저장 및 진행 차단
        ├─ 중립 그래프 시각과 공정 축 도구
        └─ 모바일 CTA·문장·모션 감소 개선
        ▼
개선 후 95/100 · 열린 P0/P1 0건 · 수용 게이트 통과
```

| 평가 항목 | 기준선 | 개선 후 | 핵심 증거 |
|---|---:|---:|---|
| 학습 목표와 행동의 명확성 | 10/15 | 15/15 | 예상 → 값 → 최종 판단 → 수리 흐름 분리 |
| 아동 친화 언어 | 14/20 | 18/20 | 자연스러운 두 문장 틀, 빈칸별 예시, 재시도 문구 |
| 정보 구조 | 9/12 | 11/12 | 320px 첫 화면 추천 CTA, 단계별 단일 우선 행동 |
| 피드백·오류 회복 | 5/13 | 13/13 | 최종 오답·목적 오답·무효 축 차단 및 회복 확인 |
| 시각적 명료성 | 9/10 | 10/10 | 중립 A/B 스타일, 직접 값·축·단위 보존 |
| 키보드·포커스 | 8/10 | 9/10 | 건너뛰기 링크, 논리적 탭 순서, 포커스 링 |
| 반응형 | 8/10 | 9/10 | 320·375·1280px 가로 넘침 없음 |
| 런타임 안정성 | 5/5 | 5/5 | 타입·82개 테스트·빌드·최종 콘솔 통과 |
| 시각 안전성과 답 유출 방지 | 3/5 | 5/5 | 차트와 시작 예시의 A/B 색·무늬·선 스타일 중립화 |
| **합계** | **71/100** | **95/100** | **통과** |

## 구현한 개선

1. 첫 그래프 선택을 `initialGraphChoice`로 보존하고, 값 확인 뒤 `값 확인 뒤 최종 판단`에서 다시 고르게 했습니다. 최종 선택은 `isCorrectMoreEmphasized`를 통과해야 축 수리로 이동합니다.
2. 첫 예상 단계에서는 정오를 알려주지 않고 모든 선택에 같은 중립 피드백을 제공합니다.
3. m5의 목적과 그래프 종류가 의도한 조합과 일치해야 관찰 단계를 통과합니다.
4. `acceptableRepairs` 목록 밖 축과 무변경 축을 거부합니다. 승인된 축만 상태에 저장하며 입력 편집 시 승인을 즉시 지웁니다.
5. `공정한 축으로 비교`가 최솟값만 바꾸지 않고 사례의 `fairTarget` 전체를 적용합니다.
6. 비교 차트의 A/B 막대 패턴·색·선 스타일·태그와 시작 예시 그림을 같은 중립 표현으로 바꿨습니다.
7. 차이 문장 틀을 자연스러운 두 문장으로 바꾸고 빈칸별 예시를 추가했습니다. 첫 미완료 빈칸만 강조합니다.
8. 결과 카드와 복사 기록에 `처음 예상`과 `값 확인 뒤 판단`을 모두 표시합니다.
9. 히어로에 `추천 연습 시작 · 약 3분` CTA를 추가하고, 조건 충족 전에는 필수 행동만, 충족 후에는 다음 버튼만 강조합니다.
10. `prefers-reduced-motion`에서는 애니메이션 대신 정적 링·외곽선으로 중요 행동을 남겼습니다.
11. 업데이트 내역에 2026-08-31 개선 기록을 추가했습니다.

## 자동 검증

```text
TypeScript: pass
Vitest: 4개 파일, 82개 테스트 pass
Vite production build: pass
git diff --check: pass
최대 파일: test/uiFlow.test.tsx 495줄
새 런타임 의존성: 없음
```

## 브라우저 수용 검증

| 시나리오 | 뷰포트 | 결과 |
|---|---:|---|
| 추천 CTA가 첫 화면 안에 보임 | 320px | 통과 |
| 가로 문서 넘침 | 320·375·1280px | 없음 |
| 선택 전 다음 버튼 경고가 선택 뒤 사라짐 | 375px | 통과 |
| 틀린 첫 예상 A는 기록되지만 최종 판단 A는 차단 | 375px | 통과 |
| 최종 판단을 B로 바꾼 뒤 진행 | 375px | 통과 |
| 기존 `46~60, 2씩` 축 그대로 제출 | 375px | 거부·진행 차단 |
| `0~60, 10씩` 축 제출 | 375px | 승인·완료 |
| 결과 카드의 `처음 A → 최종 B`와 자연스러운 문장 | 375px | 통과 |
| m5의 잘못된 시간 변화·선그래프 목적 | 375px | 진행 차단 |
| m0 공정 축 도구 | 320px | 양쪽 모두 `0~30, 5씩`, 과밀 눈금 없음 |
| m4 A/B 선 스타일 | 브라우저 DOM | dash·stroke·태그 테두리 동일 |
| 모션 감소 | 320px | `animation: none`, 2px 정적 링·box-shadow 유지 |
| 최종 페이지 콘솔 | 1280px | 오류 0, 경고 0 |
| 최종 페이지 자원 | 1280px | 앱 자원 200 OK |
| 공개 Pages 실제 학습자 경로 | 375px | 사건 1의 값 확인 → 최종 판단 수정 → 축 수리 → 수사 기록 통과 |
| 공개 시작 화면 반응형 | 320·1280px | CTA 표시·가로 문서 넘침 없음 |

브라우저 검증 중 Vite를 의도적으로 재시작할 때 발생한 일시적 `ERR_CONNECTION_REFUSED`는 최종 페이지와 앱 동작의 오류가 아닙니다. 재시작 뒤 새 페이지에서 콘솔 오류·경고 0건과 모든 자원 성공을 다시 확인했습니다.

## 변경 파일

- 상태·판정: `src/types.ts`, `src/lib/graphValidation.ts`, `src/features/graph-investigator/useInvestigationState.ts`
- 학습 흐름: `MissionScreen.tsx`, `GraphComparePanel.tsx`, `AxisRepairPanel.tsx`, `EvidencePanel.tsx`, `PurposeChoicePanel.tsx`, `ResultCard.tsx`
- 시각·시작: `InvestigationChart.tsx`, `StartScreen.tsx`, 관련 CSS 3개
- 콘텐츠: `src/data/feedbackRules.ts`, `src/data/graphCases.ts`
- 테스트: `test/dataIntegrity.test.ts`, `test/uiFlow.test.tsx`, `test/startScreen.test.tsx`

## 시각 자료 결정

새 이미지는 만들지 않았습니다. 이 앱의 학습 근거는 축·눈금·단위·값이 정확한 SVG와 HTML 표이며, 생성 이미지가 이를 대신하면 사실성과 접근 가능한 DOM을 약화할 수 있습니다. 기존 SVG는 보존하고 답을 암시하던 색·무늬만 중립화했습니다.

## 남은 확인과 릴리스 경계

- 실제 초등학생 또는 교사의 교실 관찰 평가는 아직 수행하지 않았습니다.
- VoiceOver 구현·검증은 프로젝트 지침에 따라 제외했습니다. 키보드·DOM·포커스 검증은 유지했습니다.
- 외부 HVC 등록은 별도 운영 작업으로 남겨 두었습니다.

## 릴리스 검증

- 커밋: `40b0d5b8da30750c13ad2daa45466e5453fb57ac` (`feat: improve evidence-based graph investigation`)
- 푸시: `main` → `origin/main` 완료
- CI: [Quality checks 성공](https://github.com/WBmaker2/graph-scale-investigator/actions/runs/33383836979)
- Pages: [공개 앱 열기](https://wbmaker2.github.io/graph-scale-investigator/) · 상태 `built`
- 공개 최종 자원: `index-c1wB7d44.js`, `index-BVgpdm4s.css` 모두 `200 OK`
- 공개 브라우저 최종 콘솔: 오류 0, 경고 0
- 로컬 HVC: 실행 중인 `http://127.0.0.1:5174/`에서 확인할 수 있습니다.
