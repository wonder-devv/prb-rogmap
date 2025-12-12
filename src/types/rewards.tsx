import { VitalStats } from '.'

export type RewardsLevelPerk = {
  label: string
  qualificationText: string
  unlockText?: string
  numOfShares?: number
  numOfSignups: number
  carouselImage: string
  carouselSelectedImage: string
  width: number
  showLockedOverride?: (stats: VitalStats) => boolean
  hideQualificationText?: (stats: VitalStats) => boolean
}
