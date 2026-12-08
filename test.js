const assert = require('node:assert')
const { calc } = require('./calc.js')

assert.deepStrictEqual(calc('2026-03-02', '2026-06-08'), { weeks: 14, days: 0, dpp: '2026-12-07', remaining: 182, trimester: 2 })
assert.deepStrictEqual(calc('2026-12-08', '2026-12-08'), { weeks: 0, days: 0, dpp: '2027-09-14', remaining: 280, trimester: 1 })
assert.strictEqual(calc('2026-01-01', '2026-10-15').trimester, 3) // 41s0d, já passou da DPP
assert.strictEqual(calc('2026-01-01', '2026-10-15').remaining, -7)
assert.strictEqual(calc('2026-12-09', '2026-12-08'), null) // DUM no futuro
assert.strictEqual(calc('2025-01-01', '2026-12-08'), null) // mais de 44 semanas
assert.strictEqual(calc('', '2026-12-08'), null)
// atravessa o fim do horário de verão sem perder um dia
assert.deepStrictEqual(calc('2019-02-10', '2019-02-24').weeks, 2)
console.log('ok')
