import { encryptStorage } from './storage'

const trackedUtmMediums = [
  'facebook',
  'instagram',
  'instagram_stories',
  'linkedin',
  'other',
  'twitter',
  'youtube',
  'tiktok',
]

export const parseUrlParameters = (location: Location) => {
  const { pathname, search } = location

  const referralCode = pathname.split('/u/')?.[1]
  const urlParams = new URLSearchParams(search)

  const utmSource = urlParams.get('utm_source') ?? ''

  const utmData = !!referralCode
    ? trackedUtmMediums.includes(utmSource)
      ? utmSource
      : 'other'
    : null

  return { referralCode, utmData }
}

export const storeReferralCode = (referrerId: string) =>
  encryptStorage.setItem('vital-card-referrer-id', referrerId)

export const storeUtmMedium = (utmMedium: string) =>
  encryptStorage.setItem('vital-card-utm-medium', utmMedium)

export const getReferralCode = () => encryptStorage.getItem('vital-card-referrer-id')

export const getUtmMedium = () => encryptStorage.getItem('vital-card-utm-medium')
