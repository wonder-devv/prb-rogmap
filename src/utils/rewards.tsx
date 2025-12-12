import { VitalStats } from '../types/vitalStats'
import {
  CustomCodeRewardSelected,
  CustomCodeReward,
  LimitedEditionReward,
  MetalCardRewardSelected,
  MetalCardReward,
  PremiumColorsRewardSelected,
  PremiumColorsReward,
  SilverCardReward,
} from '../images'
import { RewardsLevelPerk } from '../types'
import pluralize from 'pluralize'

// TODO: REMOVE AFTER BETA

export enum rewardsLevel {
  VITAL_CARD = 1,
  PREMIUM_COLORS,
  METAL_CARD,
  CUSTOM_LINK,
  LIMITED_EDITION,
}

export const currentRewardsLevel = (stats: VitalStats) => {
  const signups = stats.numberOfSignups
  const shares = stats.numberOfShares
  if (signups >= 50) {
    return rewardsLevel.LIMITED_EDITION
  } else if (stats.numberOfSignups >= 10 || stats.waitlistReferrals >= 50) {
    return rewardsLevel.CUSTOM_LINK
  } else {
    return rewardsLevel.METAL_CARD
  }
}

export const nextRewardsLevel = (stats: VitalStats) => {
  const signups = stats.numberOfSignups
  if (signups >= 50) {
    return null
  } else if (stats.numberOfSignups >= 10 || stats.waitlistReferrals >= 50) {
    return rewardsLevel.LIMITED_EDITION
  } else {
    return rewardsLevel.CUSTOM_LINK
  }
}

export const qualifiesForPremiumColors = (stats: VitalStats) =>
  stats.numberOfShares >= 2 || stats.numberOfSignups >= 2 || stats.waitlistReferrals >= 2
export const qualifiesForCustomLink = (stats: VitalStats) =>
  (stats.numberOfSignups >= 10 || stats.waitlistReferrals >= 50) && !stats.customCode

export const content = (stats: VitalStats) => {
  const signups = stats.numberOfSignups
  const waitlistSignups = stats.waitlistReferrals
  const shares = stats.numberOfShares
  if (signups >= 50) {
    return 'Keep referring to be number one on the leaderboard.'
  } else if (signups >= 10 || waitlistSignups >= 50) {
    return 'Keep referring to unlock the VITAL Limited edition card!'
  } else if (shares >= 2 || signups >= 2 || waitlistSignups >= 2) {
    return 'Congratulations on your free metal card in a premium color! Get 10 signups to create your very own custom referral code.'
  } else {
    const socialSharesLeft = 2 - shares
    return `Start growing your VITAL Score now to get paid cash forever. You’re only ${socialSharesLeft} social ${pluralize(
      'share',
      socialSharesLeft,
    )} away from unlocking our premium card colors.`
  }
}

export const title = (stats: VitalStats) => {
  const signups = stats.numberOfSignups
  if (signups >= 50) {
    return 'You’re crushing it!'
  } else if (signups >= 10) {
    return 'You’re crushing it!'
  } else if (signups >= 2) {
    return 'You’re on fire!'
  } else {
    return 'Welcome to VITAL'
  }
}

export const rewardsLevelPerks: Record<rewardsLevel, RewardsLevelPerk> = {
  [rewardsLevel.VITAL_CARD]: {
    label: 'Silver card',
    qualificationText: '',
    numOfShares: 0,
    numOfSignups: 0,
    carouselImage: SilverCardReward,
    carouselSelectedImage: SilverCardReward,
    width: 110,
  },
  [rewardsLevel.PREMIUM_COLORS]: {
    label: 'Premium colors',
    qualificationText: '2 social shares',
    numOfSignups: 0,
    unlockText: 'premium colors',
    carouselImage: PremiumColorsReward,
    carouselSelectedImage: PremiumColorsRewardSelected,
    width: 119,
    showLockedOverride: (stats) =>
      stats.numberOfShares < 2 && stats.numberOfSignups < 2 && stats.waitlistReferrals < 2,
  },
  [rewardsLevel.METAL_CARD]: {
    label: 'Free metal card',
    qualificationText: '',
    numOfSignups: 2,
    unlockText: 'free metal card',
    carouselImage: MetalCardReward,
    carouselSelectedImage: MetalCardRewardSelected,
    width: 122,
  },
  [rewardsLevel.CUSTOM_LINK]: {
    label: 'Custom code',
    qualificationText: '10 signups',
    numOfSignups: 10,
    unlockText: 'custom code',
    carouselImage: CustomCodeReward,
    carouselSelectedImage: CustomCodeRewardSelected,
    width: 110,
    hideQualificationText: (stats) => stats.waitlistReferrals >= 50,
  },
  [rewardsLevel.LIMITED_EDITION]: {
    label: 'Limited edition',
    qualificationText: '50 signups',
    numOfSignups: 50,
    unlockText: 'limited edition card',
    carouselImage: LimitedEditionReward,
    carouselSelectedImage: LimitedEditionReward,
    width: 80,
  },
}
