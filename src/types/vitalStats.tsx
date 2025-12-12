export type PremiumCardColors = 'silver' | 'black' | 'rose' | 'gold'

export type VitalStats = {
  sharedOnFacebook: boolean
  sharedOnTwitter: boolean
  sharedOnLinkedin: boolean
  primaryCode: string
  customCode: string
  vitalScore: number
  numberOfSignups: number
  numberOfShares: number
  waitlistReferrals: number
  preferredCardColor?: PremiumCardColors
}
