export type Analytics = {
  totalUniqueVisitors: number
  totalSignups: number
  totalconversionRate: number
  byMedia: AnalyticsMediaData[]
}

export type AnalyticsMediaData = {
  label: string
  uniqueVisitors?: number
  signups?: number
  conversionRate?: number
}
