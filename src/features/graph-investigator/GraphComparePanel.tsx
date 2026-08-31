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
  /** 사례의 검증된 fairTarget 전체 축으로 미리보기 */
  forceZeroStart?: boolean
  /** 선택 버튼 강조 애니메이션 (아직 선택 안 했을 때 학생 안내) */
  highlightSelect?: boolean
  /** 목적 선택 후 선택한 그래프 형태를 미리보기로 반영 */
  chartTypeOverride?: ChartType
  /** 관찰 단계의 예상과 값 확인 뒤 최종 판단을 구분하는 안내 */
  selectionMode?: 'prediction' | 'final'
}

export function GraphComparePanel({
  caseData,
  selectedVariantId,
  onSelectVariant,
  selectable = false,
  forceZeroStart = false,
  highlightSelect = false,
  chartTypeOverride,
  selectionMode = 'prediction',
}: Props) {
  const [showValueLabels, setShowValueLabels] = useState(true)
  const [showActualDiff, setShowActualDiff] = useState(false)

  return (
    <section className="gi-compare-panel" aria-labelledby="compare-heading">
      <div className="gi-compare-header">
        <h3 id="compare-heading" className="gi-compare-title">
          {selectionMode === 'final' ? '값 확인 뒤 최종 판단' : '두 그래프 비교'}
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
          // 공정한 축 도구는 min만 바꾸지 않고 사례가 검증한 fairTarget 전체를 적용한다.
          const variant = forceZeroStart
            ? { ...v, axis: caseData.fairTarget, chartType: chartTypeOverride ?? v.chartType }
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
            {selectionMode === 'prediction'
              ? selectedVariantId
                ? '첫 예상으로 기록했어요. 다음 단계에서 값 표를 확인한 뒤 판단을 다시 살펴봅니다.'
                : '먼저 눈으로 예상해 보세요. 어느 쪽이 차이를 더 크게 보이나요?'
              : selectedVariantId
                ? isCorrectMoreEmphasized(caseData, selectedVariantId)
                  ? '좋아요. 값을 확인한 뒤 근거에 맞게 최종 판단했어요.'
                  : selectedVariantId === 'tie'
                    ? '두 그래프가 정말 같은 정도로 보이는지 축 범위와 눈금을 다시 확인해 보세요.'
                    : '값 표와 축 범위를 다시 확인한 뒤 최종 선택을 바꿔보세요.'
                : '값과 축을 확인한 뒤 차이가 더 크게 보이는 그래프를 골라보세요.'}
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
