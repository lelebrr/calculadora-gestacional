// Regra de Naegele: DPP = DUM + 280 dias. Contas em UTC para não perder um dia em fuso/horário de verão.
var DAY = 86400000

function toUtc(iso) {
  var p = String(iso).split('-').map(Number)
  return Date.UTC(p[0], p[1] - 1, p[2])
}

/** dumISO e todayISO no formato AAAA-MM-DD. Devolve null se a DUM for futura, inválida ou de mais de 44 semanas. */
function calc(dumISO, todayISO) {
  var dum = toUtc(dumISO)
  var days = Math.round((toUtc(todayISO) - dum) / DAY)
  if (!(days >= 0 && days <= 44 * 7)) return null
  var weeks = Math.floor(days / 7)
  return {
    weeks: weeks,
    days: days % 7,
    dpp: new Date(dum + 280 * DAY).toISOString().slice(0, 10),
    remaining: 280 - days,
    trimester: weeks < 14 ? 1 : weeks < 28 ? 2 : 3,
  }
}

if (typeof module !== 'undefined') module.exports = { calc: calc }
