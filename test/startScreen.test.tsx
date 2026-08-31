/** 시작 화면의 답 단서 방지 회귀 테스트 */
// @vitest-environment jsdom
/// <reference types="@testing-library/jest-dom" />
import '@testing-library/jest-dom/vitest'
import { describe, expect, it } from 'vitest'
import { render } from '@testing-library/react'
import { StartScreen } from '@/features/graph-investigator/StartScreen'

describe('시작 화면 SVG', () => {
  it('A/B 여섯 막대가 같은 중립 fill과 opacity를 사용한다', () => {
    const { container } = render(<StartScreen onStart={() => undefined} />)
    const bars = Array.from(container.querySelectorAll('svg rect'))

    expect(bars).toHaveLength(6)
    expect(new Set(bars.map((bar) => bar.getAttribute('fill')))).toEqual(new Set(['var(--gi-text-muted)']))
    expect(new Set(bars.map((bar) => bar.getAttribute('opacity')))).toEqual(new Set(['.78']))
  })
})
