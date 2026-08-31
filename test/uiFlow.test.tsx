/**
 * 사양서 16.3절 UI 흐름 검증 (jsdom 렌더링)
 *  - 시작 → 미션 → 값 표 → 근거 → 축 수리 → 결과 카드 흐름
 *  - 키보드 접근성, ARIA 역할, 게이트(값 표 확인 없이 다음 단계 불가) 검증
 *  - IAB 웹뷰가 이 환경에서 준비되지 않아 시각 브라우저 테스트를 대신함.
 *    DOM/ARIA 검증으로 컴포넌트 렌더링과 상호작용을 기계적으로 확인한다.
 */
// @vitest-environment jsdom
/// <reference types="@testing-library/jest-dom" />
import '@testing-library/jest-dom/vitest'
import { describe, it, expect } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { GraphInvestigatorApp } from '@/features/graph-investigator/GraphInvestigatorApp'
import { InvestigationChart } from '@/features/graph-investigator/InvestigationChart'
import { GraphComparePanel } from '@/features/graph-investigator/GraphComparePanel'
import { EvidencePanel } from '@/features/graph-investigator/EvidencePanel'
import { graphCases } from '@/data/graphCases'

/**
 * 미션1(잘린 축) 진입 후 observe 단계를 통과하는 헬퍼.
 * observe 게이트: 그래프를 먼저 선택해야 check-values로 넘어감 (초등학생 참여 유도).
 * 이후 check-values 게이트까지 통과하면 explain 단계 도달.
 */
async function enterMission1ThroughObserve(user: ReturnType<typeof userEvent.setup>) {
  await user.click(screen.getByRole('button', { name: /사건 1\. 잘린 축 사건/ }))
  // observe: 그래프 하나 선택 (게이트 통과). aria-label로 매칭.
  const selectBtn = screen.getAllByRole('button', { name: /차이가 더 크게 보이는 그래프로 선택/ })[0]
  await user.click(selectBtn)
  // observe → check-values
  await user.click(screen.getByRole('button', { name: /다음 단계로/ }))
}

async function completeExplainStep(user: ReturnType<typeof userEvent.setup>) {
  // 첫 예상(A)을 값 확인 뒤 정답(B)으로 고치는 최종 판단 흐름
  await user.click(screen.getByRole('button', { name: /그래프 B를 차이가 더 크게 보이는 그래프로 선택/ }))
  await user.click(screen.getByRole('checkbox', { name: /실제 값 표 확인/ }))
  await user.click(screen.getByRole('checkbox', { name: /축이 0에서 시작하는지 확인/ }))
  const blanks = screen.getAllByRole('textbox')
  await user.type(blanks[0], '6개')
  await user.type(blanks[1], '작게')
}

async function enterRepairStep(user: ReturnType<typeof userEvent.setup>) {
  await enterMission1ThroughObserve(user)
  await user.click(screen.getByRole('button', { name: /값 표 보기/ }))
  await user.click(screen.getByRole('button', { name: /다음 단계로/ }))
  await completeExplainStep(user)
  await user.click(screen.getByRole('button', { name: /다음 단계로/ }))
}

describe('사양서 11.1절 시작 화면', () => {
  it('제목과 안내, 6개 사건 카드가 렌더링된다', () => {
    render(<GraphInvestigatorApp />)
    expect(screen.getByText('그래프 눈금 수사대')).toBeInTheDocument()
    expect(screen.getByText(/같은 자료를 다른 축으로/)).toBeInTheDocument()
    const missionButtons = screen.getAllByRole('button').filter((b) =>
      b.textContent?.includes('사건') || b.textContent?.includes('훈련소'),
    )
    expect(missionButtons.length).toBeGreaterThanOrEqual(6)
  })

  it('업데이트 내역 버튼이 열리고 닫힌다 (사양서 11.3절)', async () => {
    const user = userEvent.setup()
    render(<GraphInvestigatorApp />)
    const btn = screen.getByRole('button', { name: /업데이트 내역/ })
    expect(btn).toHaveAttribute('aria-expanded', 'false')
    await user.click(btn)
    expect(btn).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByText(/최초 MVP 공개/)).toBeInTheDocument()
    expect(screen.getByText(/2026-08-31/)).toBeInTheDocument()
  })

  it('사건 1을 누르면 미션 화면으로 진입한다', async () => {
    const user = userEvent.setup()
    render(<GraphInvestigatorApp />)
    const m1 = screen.getByRole('button', { name: /사건 1\. 잘린 축 사건/ })
    await user.click(m1)
    expect(screen.getByText('사건 1. 잘린 축 사건')).toBeInTheDocument()
    expect(screen.getByText(/네 반이 모은 재활용 병 수/)).toBeInTheDocument()
  })
})

describe('사양서 11.2절 미션 화면 - 그래프 비교', () => {
  it('공정한 축 도구가 fairTarget 전체를 적용한다', () => {
    const case1 = graphCases[1]
    render(<GraphComparePanel caseData={case1} forceZeroStart />)
    expect(screen.getAllByLabelText(/그래프 B:.*세로축 0부터 60까지, 한 칸 10개/).length).toBeGreaterThan(0)
  })

  it('두 그래프 변형(A/B)이 중립적인 이름으로 렌더링된다', () => {
    const case1 = graphCases[1] // 미션1
    const { container } = render(
      <InvestigationChart
        variant={case1.variants[0]}
        caseData={case1}
      />,
    )
    expect(screen.getByText('그래프 A')).toBeInTheDocument()
    // 한 칸 값 안내
    expect(screen.getAllByText(/한 칸 = 10개/).length).toBeGreaterThan(0)
    expect(container).toBeTruthy()
  })

  it('주의 변형도 정답을 선노출하지 않고 그래프 B로 표시된다', () => {
    const case1 = graphCases[1]
    render(
      <InvestigationChart
        variant={case1.variants[1]}
        caseData={case1}
      />,
    )
    expect(screen.getByText('그래프 B')).toBeInTheDocument()
  })

  it('SVG에 접근성 title/desc가 있다 (사양서 12절 스크린리더)', () => {
    const case1 = graphCases[1]
    const { container } = render(
      <InvestigationChart variant={case1.variants[0]} caseData={case1} />,
    )
    const svg = container.querySelector('svg')
    expect(svg).not.toBeNull()
    expect(svg?.querySelector('title')).not.toBeNull()
    expect(svg?.querySelector('desc')).not.toBeNull()
    expect(svg?.getAttribute('role')).toBe('img')
  })

  it('미션1에서 실제 값(48,50,52,54)이 차트에 라벨로 표시된다', () => {
    const case1 = graphCases[1]
    const { container } = render(
      <InvestigationChart variant={case1.variants[0]} caseData={case1} />,
    )
    // 값은 SVG text 요소로 표시됨. 모든 값이 차트 내 어딘가에 등장하는지 확인.
    const svgText = container.querySelector('svg')?.textContent ?? ''
    for (const v of case1.values) {
      expect(svgText).toContain(String(v))
    }
  })

  it('미션2는 숫자 라벨이 없어도 전체 눈금선을 렌더링한다', () => {
    const case2 = graphCases[2]
    const { container } = render(
      <InvestigationChart variant={case2.variants[1]} caseData={case2} />,
    )
    const tickGroups = Array.from(container.querySelectorAll('.gi-chart-tick'))
    expect(tickGroups).toHaveLength(7)
    expect(tickGroups.map((tick) => tick.textContent?.trim())).toEqual(['0', '5', '10', '15', '', '', ''])
  })

  it('미션3 Graph B는 변환된 cm 표시값을 사용한다', () => {
    const case3 = graphCases[3]
    const { container } = render(
      <InvestigationChart variant={case3.variants[1]} caseData={case3} />,
    )
    const svgText = container.querySelector('svg')?.textContent ?? ''
    expect(svgText).toContain('12000')
    expect(svgText).toContain('15000')
    expect(svgText).toContain('18000')
    expect(svgText).not.toMatch(/정직하게 보임|주의해서 보기/)
  })

  it('fair/watch 선그래프의 stroke-dasharray가 동일하다', () => {
    const case4 = graphCases[4]
    const { container } = render(
      <>
        <InvestigationChart variant={case4.variants[0]} caseData={case4} />
        <InvestigationChart variant={case4.variants[1]} caseData={case4} />
      </>,
    )
    const lines = Array.from(container.querySelectorAll('polyline'))
    expect(lines).toHaveLength(2)
    expect(lines[0].getAttribute('stroke-dasharray')).toBe(lines[1].getAttribute('stroke-dasharray'))
  })

  it('prediction 모드는 선택 정오를 숨기고 모든 선택에 중립 피드백을 표시한다', () => {
    const case1 = graphCases[1]
    const { rerender } = render(
      <GraphComparePanel
        caseData={case1}
        selectable
        selectedVariantId="A"
        selectionMode="prediction"
      />,
    )
    const neutral = '첫 예상으로 기록했어요. 다음 단계에서 값 표를 확인한 뒤 판단을 다시 살펴봅니다.'
    expect(screen.getByText(neutral)).toBeInTheDocument()
    expect(screen.queryByText(/근거에 맞게 최종 판단/)).not.toBeInTheDocument()

    rerender(
      <GraphComparePanel
        caseData={case1}
        selectable
        selectedVariantId="B"
        selectionMode="prediction"
      />,
    )
    expect(screen.getByText(neutral)).toBeInTheDocument()

    rerender(
      <GraphComparePanel
        caseData={case1}
        selectable
        selectedVariantId="tie"
        selectionMode="prediction"
      />,
    )
    expect(screen.getByText(neutral)).toBeInTheDocument()
  })

  it('final 모드에서만 isCorrectMoreEmphasized 피드백을 표시한다', () => {
    const case1 = graphCases[1]
    const { rerender } = render(
      <GraphComparePanel
        caseData={case1}
        selectable
        selectedVariantId="A"
        selectionMode="final"
      />,
    )
    expect(screen.getByText(/최종 선택을 바꿔보세요/)).toBeInTheDocument()

    rerender(
      <GraphComparePanel
        caseData={case1}
        selectable
        selectedVariantId="B"
        selectionMode="final"
      />,
    )
    expect(screen.getByText(/근거에 맞게 최종 판단했어요/)).toBeInTheDocument()
  })
})

describe('observe 단계 선택 게이트 (초등학생 참여 유도)', () => {
  it('그래프를 선택하지 않으면 observe → check-values로 넘어갈 수 없다', async () => {
    const user = userEvent.setup()
    render(<GraphInvestigatorApp />)
    await user.click(screen.getByRole('button', { name: /사건 1\. 잘린 축 사건/ }))
    // 선택 없이 다음 → 게이트 메시지
    await user.click(screen.getByRole('button', { name: /다음 단계로/ }))
    const gate = await screen.findByRole('alert')
    expect(gate).toHaveTextContent(/차이가 더 크게 보이는 쪽을 골라보세요/)
  })

  it('그래프를 선택하면 observe 힌트가 완료 상태로 바뀐다', async () => {
    const user = userEvent.setup()
    render(<GraphInvestigatorApp />)
    await user.click(screen.getByRole('button', { name: /사건 1\. 잘린 축 사건/ }))
    // 첫 번째 그래프(A) 선택 - aria-label로 매칭
    const selectBtn = screen.getAllByRole('button', { name: /차이가 더 크게 보이는 그래프로 선택/ })[0]
    await user.click(selectBtn)
    expect(screen.getByText(/그래프 A를 골랐어요/)).toBeInTheDocument()
  })
})

describe('사양서 18절 위험 대응: 값 표 게이트', () => {
  it('값 표를 열지 않으면 check-values → explain으로 넘어갈 수 없다', async () => {
    const user = userEvent.setup()
    render(<GraphInvestigatorApp />)
    await enterMission1ThroughObserve(user)
    // check-values 단계 안내문 확인 (strong 태그로 분할되어 있어 부분 매치)
    await screen.findByText(/실제 숫자를 확인하세요/)
    // 값 표 열지 않고 다시 next → 게이트 메시지 (role=alert로 대기)
    await user.click(screen.getByRole('button', { name: /다음 단계로/ }))
    const gate = await screen.findByRole('alert')
    expect(gate).toHaveTextContent(/값 표를 먼저 열어/)
    // 여전히 check-values 단계에 있어야 (다음으로 안 넘어감)
    expect(screen.getByText(/실제 숫자를 확인하세요/)).toBeInTheDocument()
  })

  it('값 표를 열면 다음 단계로 넘어갈 수 있다', async () => {
    const user = userEvent.setup()
    render(<GraphInvestigatorApp />)
    await enterMission1ThroughObserve(user)
    // 값 표 열기
    await user.click(screen.getByRole('button', { name: /값 표 보기/ }))
    // 값 표 본문 등장 (최댓값 54)
    expect(screen.getByText(/최댓값 54/)).toBeInTheDocument()
    // 이제 next 통과
    await user.click(screen.getByRole('button', { name: /다음 단계로/ }))
    // explain 단계: 근거 모으기
    expect(screen.getByText('근거 모으기')).toBeInTheDocument()
  })
})

describe('미션별 선택과 설명 게이트', () => {
  it('m2에서 동점 선택지를 제공한다', async () => {
    const user = userEvent.setup()
    render(<GraphInvestigatorApp />)
    await user.click(screen.getByRole('button', { name: /사건 2\. 눈금 한 칸 실종 사건/ }))
    expect(screen.getByRole('button', { name: /두 그래프가 같은 정도로 보여요/ })).toBeInTheDocument()
  })

  it('m5에서 목적과 그래프 형태를 먼저 선택한다', async () => {
    const user = userEvent.setup()
    render(<GraphInvestigatorApp />)
    await user.click(screen.getByRole('button', { name: /사건 5\. 목적에 맞는 그래프 사건/ }))
    await user.click(screen.getByRole('button', { name: /다음 단계로/ }))
    expect(screen.getByRole('alert')).toHaveTextContent(/목적.*그래프 형태/)
    await user.click(screen.getByRole('radio', { name: /범주별 양 비교/ }))
    expect(screen.getByText(/막대그래프가 잘 맞아요/)).toBeInTheDocument()
  })

  it('m5에서 목적과 그래프 형태가 틀리면 observe를 통과할 수 없다', async () => {
    const user = userEvent.setup()
    render(<GraphInvestigatorApp />)
    await user.click(screen.getByRole('button', { name: /사건 5\. 목적에 맞는 그래프 사건/ }))
    await user.click(screen.getByRole('radio', { name: /시간에 따른 변화/ }))
    await user.click(screen.getByRole('button', { name: /다음 단계로/ }))
    expect(screen.getByRole('alert')).toHaveTextContent(/목적과 그래프 형태/)
    expect(screen.getByText(/먼저, 무엇을 보여줄지 정해요/)).toBeInTheDocument()
  })

  it('처음 예상이 틀려도 값 확인 뒤 정답으로 고쳐야 explain을 통과한다', async () => {
    const user = userEvent.setup()
    render(<GraphInvestigatorApp />)
    await enterMission1ThroughObserve(user)
    await user.click(screen.getByRole('button', { name: /값 표 보기/ }))
    await user.click(screen.getByRole('button', { name: /다음 단계로/ }))

    await user.click(screen.getByRole('checkbox', { name: /실제 값 표 확인/ }))
    await user.click(screen.getByRole('checkbox', { name: /축이 0에서 시작하는지 확인/ }))
    const blanks = screen.getAllByRole('textbox')
    await user.type(blanks[0], '6개')
    await user.type(blanks[1], '크게')
    await user.click(screen.getByRole('button', { name: /다음 단계로/ }))
    expect(screen.getByRole('alert')).toHaveTextContent(/최종 판단/)

    await user.click(screen.getByRole('button', { name: /그래프 B를 차이가 더 크게 보이는 그래프로 선택/ }))
    await user.click(screen.getByRole('button', { name: /다음 단계로/ }))
    expect(screen.getByText('공정한 그래프로 고치기')).toBeInTheDocument()
  })

  it('근거와 설명 문장을 남기지 않으면 explain 단계를 통과할 수 없다', async () => {
    const user = userEvent.setup()
    render(<GraphInvestigatorApp />)
    await enterMission1ThroughObserve(user)
    await user.click(screen.getByRole('button', { name: /값 표 보기/ }))
    await user.click(screen.getByRole('button', { name: /다음 단계로/ }))
    await user.click(screen.getByRole('button', { name: /그래프 B를 차이가 더 크게 보이는 그래프로 선택/ }))
    await user.click(screen.getByRole('button', { name: /다음 단계로/ }))
    expect(screen.getByRole('alert')).toHaveTextContent(/단서를 하나 이상/)
    await user.click(screen.getByRole('checkbox', { name: /실제 값 표 확인/ }))
    await user.click(screen.getByRole('button', { name: /다음 단계로/ }))
    expect(screen.getByRole('alert')).toHaveTextContent(/빈칸을 모두/)
  })
})

describe('사양서 9절: 근거 선택 + 설명 문장', () => {
  it('근거 체크하면 설명이 나타나고 피드백이 업데이트된다', async () => {
    const user = userEvent.setup()
    render(<GraphInvestigatorApp />)
    await enterMission1ThroughObserve(user)
    await user.click(screen.getByRole('button', { name: /값 표 보기/ }))
    await user.click(screen.getByRole('button', { name: /다음 단계로/ }))

    // 근거: 값 표 + 시작점 체크 → full 피드백
    const valueTableCb = screen.getByRole('checkbox', { name: /실제 값 표 확인/ })
    const startCb = screen.getByRole('checkbox', { name: /축이 0에서 시작하는지 확인/ })
    await user.click(valueTableCb)
    await user.click(startCb)
    expect(screen.getByText(/수치와 표현을 함께 확인했어요/)).toBeInTheDocument()
  })

  it('문장 틀 빈칸이 렌더링된다', async () => {
    const user = userEvent.setup()
    render(<GraphInvestigatorApp />)
    await enterMission1ThroughObserve(user)
    await user.click(screen.getByRole('button', { name: /값 표 보기/ }))
    await user.click(screen.getByRole('button', { name: /다음 단계로/ }))
    expect(screen.getByText(/설명 문장 완성하기/)).toBeInTheDocument()
    // 빈칸 입력들
    const blanks = screen.getAllByRole('textbox')
    expect(blanks.length).toBeGreaterThanOrEqual(1)
  })

  it('highlightNote는 첫 미완료 빈칸 하나만 강조한다', () => {
    const case1 = graphCases[1]
    const state = {
      missionId: case1.id,
      phase: 'explain' as const,
      valueTableOpened: true,
      selectedEvidence: [],
      note: '',
      completed: false,
    }
    render(
      <EvidencePanel
        caseData={case1}
        state={state}
        onToggleEvidence={() => undefined}
        onNoteChange={() => undefined}
        highlightNote
      />,
    )
    const blanks = screen.getAllByRole('textbox')
    expect(blanks).toHaveLength(2)
    expect(blanks[0]).toHaveClass('gi-pulse')
    expect(blanks[1]).not.toHaveClass('gi-pulse')
  })
})

describe('사양서 11.1절 축 수리 화면', () => {
  it('축 수리 패널에 시작값/끝값/눈금/단위 입력이 있다', async () => {
    const user = userEvent.setup()
    render(<GraphInvestigatorApp />)
    await enterRepairStep(user)

    expect(screen.getByText('공정한 그래프로 고치기')).toBeInTheDocument()
    expect(screen.getByLabelText(/시작값/)).toBeInTheDocument()
    expect(screen.getByLabelText(/끝값/)).toBeInTheDocument()
    expect(screen.getByLabelText(/눈금 한 칸/)).toBeInTheDocument()
    expect(screen.getByLabelText(/단위/)).toBeInTheDocument()
  })

  it('0 시작 공정한 축으로 고치면 인정 피드백이 나온다', async () => {
    const user = userEvent.setup()
    render(<GraphInvestigatorApp />)
    await enterRepairStep(user)

    // 시작값을 0으로
    fireEvent.change(screen.getByLabelText(/시작값/), { target: { value: '0' } })
    fireEvent.change(screen.getByLabelText(/눈금 한 칸/), { target: { value: '10' } })
    await user.click(screen.getByRole('button', { name: /이 설정으로 고치기/ }))

    expect(screen.getByText(/공정한 표현이에요|✓ 공정한 표현/)).toBeInTheDocument()
  })

  it('무변경 축은 저장되지 않아 다음 단계로 갈 수 없다', async () => {
    const user = userEvent.setup()
    render(<GraphInvestigatorApp />)
    await enterRepairStep(user)
    await user.click(screen.getByRole('button', { name: /이 설정으로 고치기/ }))
    expect(screen.getByText(/허용된 공정한 축 설정과 맞지 않아요/)).toBeInTheDocument()
    await user.click(screen.getByRole('button', { name: /다음 단계로/ }))
    expect(screen.getByRole('alert')).toHaveTextContent(/축 설정을 확인/)
  })

  it('승인한 축을 다시 편집하면 승인 상태가 무효화된다', async () => {
    const user = userEvent.setup()
    render(<GraphInvestigatorApp />)
    await enterRepairStep(user)
    fireEvent.change(screen.getByLabelText(/시작값/), { target: { value: '0' } })
    fireEvent.change(screen.getByLabelText(/눈금 한 칸/), { target: { value: '10' } })
    await user.click(screen.getByRole('button', { name: /이 설정으로 고치기/ }))
    expect(screen.getByText(/공정한 표현이에요/)).toBeInTheDocument()
    fireEvent.change(screen.getByLabelText(/눈금 한 칸/), { target: { value: '7' } })
    await user.click(screen.getByRole('button', { name: /다음 단계로/ }))
    expect(screen.getByRole('alert')).toHaveTextContent(/축 설정을 확인/)
  })
})

describe('사양서 11.1절 결과 카드', () => {
  it('reflect 단계에서 수사 기록 카드가 렌더링된다', async () => {
    const user = userEvent.setup()
    render(<GraphInvestigatorApp />)
    await enterRepairStep(user)
    fireEvent.change(screen.getByLabelText(/시작값/), { target: { value: '0' } })
    fireEvent.change(screen.getByLabelText(/눈금 한 칸/), { target: { value: '10' } })
    await user.click(screen.getByRole('button', { name: /이 설정으로 고치기/ }))
    await user.click(screen.getByRole('button', { name: /다음 단계로/ }))

    expect(screen.getByText('수사 기록 카드')).toBeInTheDocument()
    expect(screen.getByText(/기록 복사/)).toBeInTheDocument()
    expect(screen.getByText('처음 예상')).toBeInTheDocument()
    expect(screen.getByText('값 확인 뒤 판단')).toBeInTheDocument()
  })
})

describe('사양서 12절 접근성', () => {
  it('모든 상호작용 요소가 키보드로 접근 가능하다 (버튼/체크박스 역할)', () => {
    render(<GraphInvestigatorApp />)
    const buttons = screen.getAllByRole('button')
    expect(buttons.length).toBeGreaterThan(0)
    // 버튼은 기본적으로 키보드 포커스 가능
    buttons.forEach((b) => {
      expect(b.tagName).toBe('BUTTON')
    })
  })

  it('phase 표시기에 aria-current가 활성 단계에 표시된다', async () => {
    const user = userEvent.setup()
    render(<GraphInvestigatorApp />)
    await user.click(screen.getByRole('button', { name: /사건 1\. 잘린 축 사건/ }))
    const phaseList = screen.getByRole('list', { name: '수사 단계' })
    const activeStep = phaseList.querySelector('[aria-current="step"]')
    expect(activeStep).toHaveTextContent('1. 그래프 관찰')
  })

  it('낙인 없는 문구 사용: "왜 틀렸"이 없다 (사양서 12절)', () => {
    const { container } = render(<GraphInvestigatorApp />)
    const text = container.textContent ?? ''
    expect(text).not.toMatch(/왜 틀렸/)
  })
})
