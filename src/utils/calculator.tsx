import fp from 'lodash/fp'
import { socialPool, vitalScoreTotal, poolFactor } from '../constants/calculator'

const percentOfPool = (score: number) => (score / vitalScoreTotal) * (1 - poolFactor)

export const estimateVitalScore = (direct: number, indirect: number) =>
  Math.round(direct * 4 + direct * indirect * 2 + direct * indirect * indirect * 1)

export const estimateTotalNetwork = (direct: number, indirect: number) =>
  direct + direct * indirect + direct * indirect * indirect

export const getEarningPotential = (vitalScore: number) =>
  Math.round(percentOfPool(vitalScore) * socialPool)

export const estimateMonthlyEarnings = fp.compose(getEarningPotential, estimateVitalScore)
