# Graph Scale Investigator 개선 구현 계획

- 작성일: 2026-08-31
- 상태: 구현 승인됨
- 근거: `elementary-webapp-ux-audit.md`, `elementary-webapp-ux-language-audit.md`, `elementary-webapp-ux-simulation-decision.md`
- 목표: 학습자가 첫인상과 값 근거를 구분하고, 올바른 그래프 판단과 유효한 축 수리를 완료해야만 결과에 도달하게 함

## 품질 목표

```text
첫인상 선택
   ↓
실제 값 확인
   ↓
근거 문장 작성
   ↓
최종 판단 수정·확정 ── 오답이면 관찰 단서와 함께 재시도
   ↓
공정한 축 수리 ─────── 무효 입력이면 저장·진행 차단
   ↓
처음 예상 ↔ 최종 판단을 보여 주는 결과
```

- P1 세 건을 모두 해소하고 회귀 테스트를 추가합니다.
- 기존 데이터 계약, 평가 함수 이름, 정적 배포 구조를 최대한 보존합니다.
- 새 런타임 의존성, 외부 데이터, 개인정보 수집, 음성 기능을 추가하지 않습니다.
- 수정 후 모든 소스 파일을 500줄 미만으로 유지합니다.

## 구현 순서

### 1. 학습 상태와 단계 잠금 수정

대상:

- `src/features/graph-investigator/useInvestigationState.ts`
- `src/features/graph-investigator/MissionScreen.tsx`
- `src/types.ts`
- 관련 테스트

변경:

- 첫 그래프 선택을 `initialGraphChoice`에 한 번 기록하고 최종 선택은 별도로 갱신합니다.
- 관찰 단계의 첫 선택은 예상이므로 오답도 허용합니다.
- 값 확인·근거 작성 뒤 최종 판단 단계에서 다시 선택할 수 있게 합니다.
- 최종 판단은 `isCorrectMoreEmphasized`가 참이어야 통과합니다.
- 목적·그래프 종류 미션은 의도된 조합과 일치해야 통과합니다.
- 상태가 바뀔 때 낡은 단계 안내를 지웁니다.

### 2. 축 수리 판정과 상태 무효화

대상:

- `src/lib/graphValidation.ts`
- `src/features/graph-investigator/AxisRepairPanel.tsx`
- `src/features/graph-investigator/useInvestigationState.ts`
- 관련 테스트

변경:

- `acceptableRepairs`가 있으면 일치한 수리만 승인합니다.
- 무변경·범위 오류·눈금 오류를 성공으로 저장하지 않습니다.
- 입력을 다시 편집하면 이전 승인 상태와 제출 피드백을 초기화합니다.
- 미션 진행 조건은 `repairedAxis` 존재가 아니라 승인된 수리 저장 여부로 판정합니다.

### 3. 그래프 비교와 공정 축 도구 개선

대상:

- `src/features/graph-investigator/GraphComparePanel.tsx`
- `src/features/graph-investigator/InvestigationChart.tsx`
- `src/features/graph-investigator/ValueTable.tsx`
- 관련 스타일과 테스트

변경:

- 비교 그래프의 정답 연상 색·무늬를 중립화하고 선택 상태만 명확히 표시합니다.
- 설명 단계의 제목을 `값 확인 뒤 최종 판단`으로 바꿉니다.
- `공정한 축으로 비교` 도구는 사례의 `fairTarget` 전체 설정을 적용합니다.
- SVG와 HTML 표의 값·단위 계약은 그대로 유지합니다.

### 4. 문구·결과·시작 CTA 개선

대상:

- `src/features/graph-investigator/EvidencePanel.tsx`
- `src/features/graph-investigator/ResultCard.tsx`
- `src/features/graph-investigator/StartScreen.tsx`
- `src/features/graph-investigator/GraphInvestigatorApp.tsx`
- 스타일과 테스트

변경:

- 근거 문장을 두 문장으로 나누고 `예: 6개`, `예: 크게`처럼 빈칸별 힌트를 줍니다.
- 결과에 `처음 예상`과 `값 확인 뒤 판단`을 함께 표시합니다.
- 모바일 첫 화면의 히어로에 `추천 연습 시작`과 `약 3분`을 배치합니다.
- 2026-08-31 업데이트 내역을 추가합니다.
- 조건 미충족 시 필수 행동에만 `gi-pulse`, 모두 충족되면 다음 버튼에 `gi-pulse`를 적용합니다.
- `prefers-reduced-motion`에서는 애니메이션 대신 정적 링을 표시합니다.

## 자동 검증 계획

| ID | 시나리오 | 기대 결과 |
|---|---|---|
| TEST-001 | 첫 그래프를 틀리게 예상 | 값 확인 단계까지는 진행 가능 |
| TEST-002 | 값 확인 뒤 틀린 그래프를 최종 선택 | 축 수리 단계로 진행 불가 |
| TEST-003 | 값 확인 뒤 올바른 그래프로 수정 | 축 수리 단계로 진행 가능 |
| TEST-004 | 목적 또는 그래프 종류 오답 | 관찰 단계에서 진행 불가 |
| TEST-005 | 기존 과장 축을 그대로 적용 | 수리 상태에 저장되지 않고 진행 불가 |
| TEST-006 | 허용된 공정 축 적용 | 성공 피드백과 함께 진행 가능 |
| TEST-007 | 승인 뒤 입력을 다시 편집 | 승인 상태가 즉시 무효화됨 |
| TEST-008 | 공정 축 비교 도구 사용 | `fairTarget`의 min/max/tickStep/unit/type 적용 |
| TEST-009 | 결과 카드 | 처음 예상과 최종 판단을 모두 표시 |
| TEST-010 | 업데이트·CTA | 2026-08-31 내역과 모바일 상단 CTA 존재 |

실행 게이트:

1. 타입 검사
2. 전체 단위·컴포넌트 테스트
3. 프로덕션 빌드
4. 1280px, 375px, 320px 동일 학습 시나리오 브라우저 회귀
5. 키보드 포커스, 가로 넘침, 콘솔 오류 확인
6. 시뮬레이션 시험 기록 작성

## 브라우저 회귀 시나리오

- 시작 화면: 추천 CTA가 320px 첫 화면에서 보이고 바로 미션을 시작함
- 오답 회복: m1에서 A를 처음 예상한 뒤 값 확인, 근거 작성, B로 최종 수정함
- 오답 차단: 최종 판단 A와 무변경 축이 각각 진행을 막음
- 정상 완료: 올바른 판단과 허용 축으로 완료하고 결과에 예상 변화가 나타남
- 공정 축 도구: m0에서 과밀 눈금 없이 검증된 공정 축을 표시함
- 목적 미션: m5에서 틀린 목적·그래프 종류가 다음 단계로 넘어가지 않음
- 모션 감소: CTA가 움직이지 않으면서 정적 테두리로 강조됨

## 범위와 위임

- 이 문서가 저장된 뒤 실제 코딩은 프로젝트 지침에 따라 `gpt-5.6-luna` 구현 에이전트에 위임합니다.
- 주 에이전트는 변경을 독립 검토하고 자동·브라우저 검증을 수행합니다.
- 이번 요청에는 커밋, 푸시, 배포, HVC 등록이 포함되지 않으므로 로컬 검증 완료에서 멈춥니다.
