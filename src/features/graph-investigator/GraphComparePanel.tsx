/**
 * 그래프 비교 패널 (사양서 11.2절 중앙 영역, 7.2절 수사 도구)
 *  - 두 변형 그래프를 나란히 표시
 *  - 수사 도구 토글: 실제 차이 표시 / 값 라벨 / 0으로 보기 등
 *  - 모바일에서는 세로 흐름으로 전환 (사양서 11.2절)
 */
import { useState } from 'react'
import type { ChartType, GraphCase, GraphChoice } from '@/types'
import { isCorrectMoreEmphasized } from '@/lib/graphValidation'
import { InvestigationChart } from './InvestigationChart'

type Props = {
  caseData: GraphCase
  selectedVariantId?: GraphChoice
  onSelectVariant?: (id: GraphChoice) => void
  /** observe 단계에서 선택 가능 여부 */
  selectable?: boolean
  /** 강제로 0 시작 축으로 미리보기 (수사 도구 "축 0으로 보기") */
  forceZeroStart?: boolean
  /** 선택 버튼 강조 애니메이션 (아직 선택 안 했을 때 학생 안내) */
  highlightSelect?: boolean
  /** 목적 선택 후 선택한 그래프 형태를 미리보기로 반영 */
  chartTypeOverride?: ChartType
}

export function GraphComparePanel({
  caseData,
  selectedVariantId,
  onSelectVariant,
  selectable = false,
  forceZeroStart = false,
  highlightSelect = false,
  chartTypeOverride,
}: Props) {
  const [showValueLabels, setShowValueLabels] = useState(true)
  const [showActualDiff, setShowActualDiff] = useState(false)

  return (
    <section className="gi-compare-panel" aria-labelledby="compare-heading">
      <div className="gi-compare-header">
        <h3 id="compare-heading" className="gi-compare-title">
          두 그래프 비교
        </h3>
        <div className="gi-tool-row" role="group" aria-label="수사 도구">
          <button
            type="button"
            className={`gi-tool-chip ${showValueLabels ? 'gi-tool-chip-on' : ''}`}
            aria-pressed={showValueLabels}
            onClick={() => setShowValueLabels((v) => !v)}
          >
            값 표시
          </button>
          <button
            type="button"
            className={`gi-tool-chip ${showActualDiff ? 'gi-tool-chip-on' : ''}`}
            aria-pressed={showActualDiff}
            onClick={() => setShowActualDiff((v) => !v)}
          >
            실제 차이 표시
          </button>
        </div>
      </div>

      <div className="gi-compare-grid">
        {caseData.variants.map((v) => {
          // forceZeroStart 도구: min을 0으로 강제 (수사 도구 "축 0으로 보기")
          const variant = forceZeroStart
            ? { ...v, axis: { ...v.axis, min: 0 }, chartType: chartTypeOverride ?? v.chartType }
            : { ...v, chartType: chartTypeOverride ?? v.chartType }
          return (
            <InvestigationChart
              key={v.id}
              variant={variant}
              caseData={caseData}
              showValueLabels={showValueLabels}
              showActualDiff={showActualDiff}
              selected={selectable && selectedVariantId === v.id}
              onSelect={selectable ? onSelectVariant : undefined}
              highlightSelect={highlightSelect && selectable && !selectedVariantId}
            />
          )
        })}
      </div>

      {selectable && (
        <>
          <p className="gi-compare-prompt" aria-live="polite">
            {selectedVariantId
              ? isCorrectMoreEmphasized(caseData, selectedVariantId)
                ? '좋아요. 축과 눈금을 비교한 결과와 잘 맞는 선택이에요.'
                : selectedVariantId === 'tie'
                  ? '두 그래프가 정말 같은 정도로 보이는지 축 범위와 눈금을 다시 확인해 보세요.'
                  : '선택한 뒤에도 실제 값과 축 범위를 다시 확인해 보세요.'
              : '어느 쪽이 차이를 더 크게 보이게 하나요? 또는 두 그래프가 같다고 생각하나요?'}
          </p>
          <button
            type="button"
            className={`gi-chart-tie-btn ${selectedVariantId === 'tie' ? 'gi-chart-tie-selected' : ''} ${highlightSelect && !selectedVariantId ? 'gi-pulse' : ''}`}
            onClick={() => onSelectVariant?.('tie')}
            aria-pressed={selectedVariantId === 'tie'}
          >
            {selectedVariantId === 'tie' ? '✓ 두 그래프가 같은 정도로 보여요' : '두 그래프가 같은 정도로 보여요'}
          </button>
        </>
      )}
    </section>
  )
}
