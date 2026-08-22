/**
 * 그래프 변형에 표시할 값 계산.
 * 원자료는 미션의 기준 단위로 보관하고, 축 단위가 다를 때만 표시값을 변환한다.
 */
import type { AxisConfig, GraphCase, GraphVariant } from '@/types'
import { convertUnit, isLengthUnit, type LengthUnit } from './unitConvert'

export type DisplayValues = {
  values: number[]
  unit: string
  label: string
  converted: boolean
}

/** 기준 단위의 원자료를 원하는 표시 단위로 변환한다. */
export function valuesInUnit(values: number[], fromUnit: string, toUnit: string): number[] {
  if (fromUnit === toUnit) return [...values]
  if (!isLengthUnit(fromUnit) || !isLengthUnit(toUnit)) {
    throw new Error(`지원하지 않는 단위 변환입니다: ${fromUnit} → ${toUnit}`)
  }
  return values.map((value) => convertUnit(value, fromUnit as LengthUnit, toUnit as LengthUnit))
}

/** 축 단위에 맞는 그래프 표시값과 설명을 반환한다. */
export function getDisplayValues(caseData: GraphCase, variant: GraphVariant): DisplayValues {
  const values = valuesInUnit(caseData.values, caseData.unit, variant.axis.unit)
  return {
    values,
    unit: variant.axis.unit,
    label: variant.axis.label,
    converted: variant.axis.unit !== caseData.unit,
  }
}

/** 수리 미리보기처럼 별도 축을 사용할 때도 같은 변환 규칙을 적용한다. */
export function getValuesForAxis(caseData: GraphCase, axis: AxisConfig): number[] {
  return valuesInUnit(caseData.values, caseData.unit, axis.unit)
}

/** 기준 축 라벨의 단위 괄호를 새 단위로 바꾼다. */
export function getAxisLabelForUnit(caseData: GraphCase, unit: string): string {
  if (unit === caseData.unit) return caseData.valueAxisLabel
  const suffix = `(${caseData.unit})`
  return caseData.valueAxisLabel.includes(suffix)
    ? caseData.valueAxisLabel.replace(suffix, `(${unit})`)
    : `${caseData.valueAxisLabel} (${unit})`
}
