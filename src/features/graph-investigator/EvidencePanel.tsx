/**
 * 근거 패널 + 설명 문장 조립 (사양서 7.2절 근거 형광펜, 9.2절 문장 틀)
 *  - 학생이 근거 단서를 선택 (사양서 5.1절 읽기 절차)
 *  - 문장 틀을 골라 빈칸 채우기 (사양서 9.2절)
 *  - 선택 근거에 따라 부분 인정 피드백 (사양서 9.1절)
 */
import { useState } from 'react'
import type { GraphCase, InvestigationState } from '@/types'
import { getEvidenceFeedback } from '@/data/feedbackRules'

const MAX_BLANK_LENGTH = 40

type Props = {
  caseData: GraphCase
  state: InvestigationState
  onToggleEvidence: (id: string) => void
  onNoteChange: (note: string) => void
  highlightEvidence?: boolean
  highlightNote?: boolean
}

export function EvidencePanel({
  caseData,
  state,
  onToggleEvidence,
  onNoteChange,
  highlightEvidence = false,
  highlightNote = false,
}: Props) {
  const [selectedTemplate, setSelectedTemplate] = useState(0)
  const template = caseData.sentenceTemplates[selectedTemplate] ?? ''
  const blankCount = (template.match(/___/g) ?? []).length
  const [blanks, setBlanks] = useState<string[]>([])
  const firstIncompleteBlankIndex = Array.from({ length: blankCount }, (_, index) => index).find(
    (index) => !(blanks[index]?.trim()),
  )

  const handleBlankChange = (idx: number, value: string) => {
    const nextValue = value.slice(0, MAX_BLANK_LENGTH)
    setBlanks((prev) => {
      const next = [...prev]
      next[idx] = nextValue
      return next
    })
    // 조립된 문장을 note로 저장. 부모 상태 변경을 자식 state updater 안에서 호출하지 않는다.
    const next = [...blanks]
    next[idx] = nextValue
    let assembled = template
    next.forEach((b) => {
      assembled = assembled.replace('___', b || '___')
    })
    onNoteChange(assembled)
  }

  const handleTemplateChange = (idx: number) => {
    setSelectedTemplate(idx)
    setBlanks([])
    onNoteChange(caseData.sentenceTemplates[idx])
  }

  const feedback = getEvidenceFeedback(state, caseData)

  return (
    <section className="gi-evidence-panel" aria-labelledby="evidence-heading">
      <h3 id="evidence-heading" className="gi-section-title">
        근거 모으기
      </h3>
      <p className="gi-section-desc">
        확인한 단서에 형광펜을 치세요. 그래프만 보지 않고 실제 값·축·단위·눈금을 찾는 게 수사예요.
      </p>

      <ul className="gi-evidence-list" role="group" aria-label="근거 단서 선택">
        {caseData.evidencePrompts.map((ev, index) => {
          const checked = state.selectedEvidence.includes(ev.id)
          return (
            <li key={ev.id}>
              <label className={`gi-evidence-item ${checked ? 'gi-evidence-on' : ''} ${highlightEvidence && !checked && !caseData.evidencePrompts.slice(0, index).some((item) => !state.selectedEvidence.includes(item.id)) ? 'gi-pulse' : ''}`}>
                <input
                  type="checkbox"
                  name={`evidence-${ev.id}`}
                  checked={checked}
                  onChange={() => onToggleEvidence(ev.id)}
                />
                <span className="gi-evidence-label">{ev.label}</span>
                {checked && (
                  <span className="gi-evidence-explain">{ev.explanation}</span>
                )}
              </label>
            </li>
          )
        })}
      </ul>

      <div
        className={`gi-evidence-feedback gi-feedback-${feedback.level}`}
        role="status"
        aria-live="polite"
      >
        {feedback.message}
      </div>

      <div className="gi-sentence-builder">
        <h4 className="gi-subsection-title">설명 문장 완성하기</h4>
        <div
          className="gi-template-row"
          role="radiogroup"
          aria-label="문장 틀 선택"
          onKeyDown={(e) => {
            // WAI-ARIA radiogroup 키보드: 좌/우(또는 상/하) 화살표로 이동
            const count = caseData.sentenceTemplates.length
            if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
              e.preventDefault()
              handleTemplateChange((selectedTemplate + 1) % count)
            } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
              e.preventDefault()
              handleTemplateChange((selectedTemplate - 1 + count) % count)
            }
          }}
        >
          {caseData.sentenceTemplates.map((_, i) => (
            <button
              key={i}
              type="button"
              role="radio"
              aria-checked={selectedTemplate === i}
              tabIndex={selectedTemplate === i ? 0 : -1}
              className={`gi-template-btn ${selectedTemplate === i ? 'gi-template-on' : ''}`}
              onClick={() => handleTemplateChange(i)}
            >
              틀 {i + 1}
            </button>
          ))}
        </div>

        <div className="gi-sentence-fill">
          {template.split('___').map((part, i, arr) => (
            <span key={i}>
              {part}
              {i < arr.length - 1 && (
                <input
                  type="text"
                  className={`gi-blank-input ${highlightNote && firstIncompleteBlankIndex === i ? 'gi-pulse' : ''}`}
                  name={`blank-${selectedTemplate}-${i}`}
                  autoComplete="off"
                  spellCheck={false}
                  maxLength={MAX_BLANK_LENGTH}
                  value={blanks[i] ?? ''}
                  onChange={(e) => handleBlankChange(i, e.target.value)}
                  placeholder={getBlankPlaceholder(template, i)}
                  aria-label={`빈칸 ${i + 1}`}
                  style={{
                    width: `${Math.min(260, Math.max(90, (blanks[i]?.length ?? 4) * 12 + 40))}px`,
                    maxWidth: '100%',
                  }}
                />
              )}
            </span>
          ))}
          <span className="gi-blank-count" aria-hidden="true">
            ({blankCount}개 빈칸)
          </span>
        </div>
      </div>
    </section>
  )
}

function getBlankPlaceholder(template: string, index: number) {
  if (template.includes('실제 값의 차이는')) {
    return index === 0 ? '예: 6개' : '예: 크게'
  }
  if (template.includes('단위가')) {
    return ['예: m', '예: cm', '예: 100', '예: 같'][index] ?? '예: 알맞게'
  }
  if (template.includes('한 칸은')) {
    return ['예: 5', '예: 개', '예: 수요일', '예: 20'][index] ?? '예: 알맞게'
  }
  if (template.includes('이 그래프는')) {
    return index === 0 ? '예: 범주별 양' : '예: 메뉴별 학생 수'
  }
  if (template.includes('나는')) {
    return index === 0 ? '예: 시작값과 눈금' : '예: 공정하게'
  }
  return index === 0 ? '예: 시작값' : '예: 공정하게'
}
