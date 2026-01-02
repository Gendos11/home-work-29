const { ageClassification, weekFn } = require('../functions')

describe('ageClassification', () => {
  const cases = [
    [-1, null],
    [0, null],
    [1, 'Дитинство'],
    [24, 'Дитинство'],
    [24.01, 'Молодість'],
    [44, 'Молодість'],
    [44.01, 'Зрілість'],
    [65, 'Зрілість'],
    [65.1, 'Старість'],
    [75, 'Старість'],
    [75.01, 'Довголіття'],
    [90, 'Довголіття'],
    [90.01, 'Рекорд'],
    [122, 'Рекорд'],
    [122.01, null],
    [150, null]
  ]

  test.each(cases)('ageClassification(%p) -> %p', (input, expected) => {
    expect(ageClassification(input)).toBe(expected)
  })
})

describe('weekFn', () => {
  const validCases = [
    [1, 'Понеділок'],
    [2, 'Вівторок'],
    [3, 'Середа'],
    [4, 'Четвер'],
    [5, "П'ятниця"],
    [6, 'Субота'],
    [7, 'Неділя']
  ]

  test.each(validCases)('weekFn(%p) -> %p', (input, expected) => {
    expect(weekFn(input)).toBe(expected)
  })

  const invalidCases = [9, 1.5, '2']

  test.each(invalidCases)('weekFn(%p) -> null for invalid input', (input) => {
    expect(weekFn(input)).toBeNull()
  })
})
