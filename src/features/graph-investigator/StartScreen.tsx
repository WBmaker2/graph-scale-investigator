/**
 * 시작 화면 + 업데이트 내역 (사양서 11.1절, 11.3절)
 *  - 제목, 수사 안내, 학년·수업 시간 안내
 *  - 업데이트 내역 버튼 (사양서 11.3절)
 */
import { useState } from 'react'
import { graphCases } from '@/data/graphCases'

type Props = {
  onStart: (missionIndex: number) => void
}

export function StartScreen({ onStart }: Props) {
  const [showUpdates, setShowUpdates] = useState(false)

  return (
    <div className="gi-start">
      <header className="gi-start-header">
        <p className="gi-start-eyebrow">초등 5~6학년 수학 · 미디어 문해</p>
        <h1 className="gi-start-title">그래프 눈금 수사대</h1>
        <p className="gi-start-subtitle">
          같은 자료를 다른 축으로 그리면 판단이 어떻게 달라지는지 수사하는 한 차시 활동
        </p>
        <button type="button" className="gi-primary-btn gi-start-hero-cta gi-pulse" onClick={() => onStart(0)}>
          추천 연습 시작 <span className="gi-start-cta-meta">약 3분</span> →
        </button>
      </header>

      <section className="gi-start-intro" aria-labelledby="intro-heading">
        <h2 id="intro-heading" className="gi-sr-only">
          수사 안내
        </h2>
        <p>
          그래프는 같은 자료라도 <strong>축의 시작점·눈금 간격·단위</strong>가 다르면
          다르게 보일 수 있어요. 이 수사대에서는 그래프의 모양만 보지 않고, 실제 숫자와
          표현을 함께 확인하는 연습을 합니다.
        </p>
        <div className="gi-start-visual" aria-label="같은 값도 축에 따라 다르게 보이는 예시">
          <div className="gi-start-visual-copy">
            <strong>같은 값, 다른 인상</strong>
            <span>막대보다 먼저 축과 눈금을 살펴봐요.</span>
          </div>
          <svg viewBox="0 0 280 112" role="img" aria-label="축이 다른 두 막대그래프 예시">
            <line x1="22" y1="18" x2="22" y2="88" stroke="currentColor" strokeWidth="1.5" />
            <line x1="22" y1="88" x2="126" y2="88" stroke="currentColor" strokeWidth="1.5" />
            <rect x="38" y="34" width="18" height="54" rx="3" fill="var(--gi-text-muted)" opacity=".78" />
            <rect x="72" y="27" width="18" height="61" rx="3" fill="var(--gi-text-muted)" opacity=".78" />
            <rect x="106" y="20" width="18" height="68" rx="3" fill="var(--gi-text-muted)" opacity=".78" />
            <text x="75" y="105" textAnchor="middle">A · 0 시작</text>
            <line x1="154" y1="54" x2="154" y2="88" stroke="currentColor" strokeWidth="1.5" />
            <line x1="154" y1="88" x2="258" y2="88" stroke="currentColor" strokeWidth="1.5" />
            <rect x="170" y="45" width="18" height="43" rx="3" fill="var(--gi-text-muted)" opacity=".78" />
            <rect x="204" y="35" width="18" height="53" rx="3" fill="var(--gi-text-muted)" opacity=".78" />
            <rect x="238" y="25" width="18" height="63" rx="3" fill="var(--gi-text-muted)" opacity=".78" />
            <text x="206" y="105" textAnchor="middle">B · 시작점 확인</text>
          </svg>
        </div>
        <ol className="gi-start-procedure">
          <li>제목과 두 축, 단위, 눈금 한 칸을 찾습니다.</li>
          <li>값 표를 열어 실제 숫자를 확인합니다.</li>
          <li>시각적 인상과 실제 수치 차이를 비교합니다.</li>
          <li>공정한 그래프로 축을 고치고 이유를 씁니다.</li>
        </ol>
        <p className="gi-start-meta">
          수업 시간: 약 20분 · 서버 없이 브라우저에서만 실행 · 새로고침하면 처음부터
        </p>
      </section>

      <section className="gi-start-missions" aria-labelledby="missions-heading">
        <h2 id="missions-heading" className="gi-start-h2">
          사건 선택
        </h2>
        <ul className="gi-mission-list">
          {graphCases.map((c, i) => (
            <li key={c.id}>
              <button
                type="button"
                className="gi-mission-card"
                onClick={() => onStart(i)}
              >
                <span className="gi-mission-card-num">
                  {c.isTutorial ? '연습' : `${i}번`}
                </span>
                <span className="gi-mission-card-title">{c.title}</span>
                {i === 0 && <span className="gi-mission-card-recommended">추천 시작</span>}
                <span className="gi-mission-card-concept">{c.coreConcept}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section className="gi-start-updates" aria-labelledby="updates-heading">
        <button
          type="button"
          className="gi-link-btn"
          aria-expanded={showUpdates}
          aria-controls="updates-body"
          onClick={() => setShowUpdates((v) => !v)}
        >
          <span aria-hidden="true">{showUpdates ? '▼' : '▶'}</span> 업데이트 내역
        </button>
        {showUpdates && (
          <div id="updates-body" className="gi-updates-body">
            <ul>
              <li>
                <strong>2026-07-27</strong> · 최초 MVP 공개. 튜토리얼 + 5개 사건(잘린 축,
                눈금 한 칸, 단위 바꾸기, 선 기울기 착시, 목적에 맞는 그래프).
              </li>
              <li>
                <strong>2026-07-27</strong> · 판정 문구 조정: "왜곡" 대신 "과장되어 보일 수
                있음" 사용. "0이 아니면 무조건 틀림" 오개념 방지 문구 추가.
              </li>
              <li>
                <strong>2026-07-27</strong> · 접근성: 색 외 텍스처(사선/점)로 정직/주의
                구분, 키보드 조작·스크린리더 지원.
              </li>
              <li>
                <strong>2026-08-01</strong> · 실제 사용자 관점에서 미션 안내·모바일 흐름·단계 이동을 다듬었습니다.
              </li>
              <li>
                <strong>2026-08-06</strong> · 단계별 필수 액션 버튼에 `gi-pulse` 아우라 강조를 추가했습니다.
              </li>
              <li>
                <strong>2026-08-22</strong> · 단위 변환·눈금선·동점 선택·목적 선택과 모바일 입력 흐름을 개선했습니다.
              </li>
              <li>
                <strong>2026-08-31</strong> · 처음 예상과 최종 판단을 분리하고, 정답을 암시하던 A/B 색·무늬를 중립화했으며 목적·축 수리 게이트·공정 축 도구·모바일 시작 CTA를 다듬었습니다.
              </li>
            </ul>
          </div>
        )}
      </section>
    </div>
  )
}
