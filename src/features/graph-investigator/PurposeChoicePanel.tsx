/**
 * 목적에 맞는 그래프 선택 패널.
 * 자료의 질문(무엇을 보여줄지)과 표현 형태(어떻게 그릴지)를 분리해 고르게 한다.
 */
import type { ChartType, GraphCase, IntendedPurpose } from '@/types'

type Props = {
  caseData: GraphCase
  selectedPurpose?: IntendedPurpose
  selectedChartType?: ChartType
  onSelectPurpose: (purpose: IntendedPurpose, recommendedChartType: ChartType) => void
  onSelectChartType: (chartType: ChartType) => void
  highlight?: boolean
}

const CHART_TYPE_OPTIONS: Array<{ id: ChartType; label: string; description: string }> = [
  { id: 'bar', label: '막대그래프', description: '항목의 양을 나란히 비교할 때' },
  { id: 'line', label: '선그래프', description: '시간 순서에 따른 변화를 볼 때' },
]

export function PurposeChoicePanel({
  caseData,
  selectedPurpose,
  selectedChartType,
  onSelectPurpose,
  onSelectChartType,
  highlight = false,
}: Props) {
  const options = caseData.purposeOptions ?? []
  if (options.length === 0) return null

  const selectionComplete = selectedPurpose !== undefined && selectedChartType !== undefined
  const selectionMatches =
    selectedPurpose === caseData.intendedPurpose && selectedChartType === caseData.chartType

  return (
    <section className="gi-purpose-panel" aria-labelledby="purpose-heading">
      <h3 id="purpose-heading" className="gi-section-title">
        먼저, 무엇을 보여줄지 정해요
      </h3>
      <p className="gi-section-desc">
        같은 자료도 목적에 따라 알맞은 그래프가 달라질 수 있어요. 목적과 그래프 형태를 골라 보세요.
      </p>

      <fieldset className="gi-choice-fieldset">
        <legend className="gi-subsection-title">보여줄 목적</legend>
        <div className="gi-purpose-options" role="radiogroup" aria-label="그래프 목적 선택">
          {options.map((option, index) => {
            const selected = selectedPurpose === option.id
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={selected}
                className={`gi-purpose-option ${selected ? 'gi-purpose-option-selected' : ''} ${highlight && index === 0 && !selectedPurpose ? 'gi-pulse' : ''}`}
                onClick={() => onSelectPurpose(option.id, option.chartType)}
              >
                <span className="gi-purpose-option-label">{option.label}</span>
                <span className="gi-purpose-option-description">{option.description}</span>
              </button>
            )
          })}
        </div>
      </fieldset>

      <fieldset className="gi-choice-fieldset">
        <legend className="gi-subsection-title">그래프 형태</legend>
        <div className="gi-chart-type-options" role="radiogroup" aria-label="그래프 형태 선택">
          {CHART_TYPE_OPTIONS.map((option) => {
            const selected = selectedChartType === option.id
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={selected}
                className={`gi-chart-type-option ${selected ? 'gi-chart-type-option-selected' : ''}`}
                onClick={() => onSelectChartType(option.id)}
              >
                <span className="gi-chart-type-label">{option.label}</span>
                <span className="gi-chart-type-description">{option.description}</span>
              </button>
            )
          })}
        </div>
      </fieldset>

      {selectionComplete && (
        <p
          className={`gi-purpose-feedback ${selectionMatches ? 'gi-feedback-ok' : 'gi-feedback-hint'}`}
          role="status"
          aria-live="polite"
        >
          {selectionMatches
            ? '좋아요. 이 자료는 메뉴별 양을 비교하므로 막대그래프가 잘 맞아요.'
            : '자료의 범주와 시간 순서를 살펴보며 목적과 그래프 형태를 다시 생각해 보세요.'}
        </p>
      )}
    </section>
  )
}
