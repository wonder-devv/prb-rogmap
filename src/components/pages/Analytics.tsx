import { useHistory } from 'react-router-dom'
import React, { useEffect, useContext, useState } from 'react'

import { AuthContext, userOtpFromStorage } from '../../contexts/AuthContext'
import { Box } from '../elements'
import { CurrentUserContext } from '../../contexts/CurrentUserContext'
import { paths } from '../../utils/Routes'
import { scrollToTop } from '../../utils/helpers'
import { useVitalSpinner } from '../../hooks/useVitalSpinner'

import AnalyticsTable from '../molecules/AnalyticsTable'
import VitalSpinner from '../atoms/VitalSpinner'
import { getAnalyticsData } from '../../utils/api'

// TODO: REMOVE AFTER BETA

const Anayltics: React.FC = () => {
  const [isLoading, setIsLoading] = useState(false)
  const [showSpinner, setShowSpinner] = useVitalSpinner(true, { withScroll: false })
  const { vitalStats, isNewUser, isPasswordReset, analytics, setAnalytics } =
    useContext(CurrentUserContext)
  const { logout } = useContext(AuthContext)
  const history = useHistory()

  useEffect(() => {
    scrollToTop()
  }, [])

  useEffect(() => {
    setShowSpinner(isLoading)
  }, [isLoading])

  useEffect(() => {
    if (isNewUser || isPasswordReset) {
      history.push(paths.setPassword.path)
    }
  }, [isNewUser, isPasswordReset])

  useEffect(() => {
    if ((isNewUser || isPasswordReset) && !userOtpFromStorage()) {
      logout()
    }
  }, [isNewUser, isPasswordReset, logout])

  useEffect(() => {
    if (!analytics) {
      getAnalytics()
    }
  }, [analytics])

  const getAnalytics = async () => {
    setIsLoading(true)
    try {
      const getAnalyticsDataResponse = await getAnalyticsData()
      if (getAnalyticsDataResponse.status === 401) {
        logout()
      } else if (getAnalyticsDataResponse.status === 200) {
        const responseJSON = await getAnalyticsDataResponse.json()
        if (
          responseJSON?.data !== null &&
          responseJSON.data?.referrals !== null &&
          responseJSON.data?.signups !== null
        ) {
          let totalReferrals = (Object.values(responseJSON?.data.referrals) as number[]).reduce(
            (acc: number, curr: number) => acc + curr,
            0,
          )
          const totalSignups = (Object.values(responseJSON?.data.signups) as number[]).reduce(
            (acc: number, curr: number) => acc + curr,
            0,
          )

          totalReferrals = totalReferrals > totalSignups ? totalReferrals : totalSignups
          setAnalytics({
            totalUniqueVisitors: totalReferrals,
            totalSignups: totalSignups,
            totalconversionRate: totalReferrals > 0 ? (totalSignups / totalReferrals) * 100 : 0,
            byMedia: Object.keys(responseJSON?.data.referrals).map((media) => {
              let uniqueVisitors = responseJSON?.data.referrals[media] ?? 0
              const signups = responseJSON?.data.signups[media] ?? 0

              uniqueVisitors = uniqueVisitors > signups ? uniqueVisitors : signups
              return {
                label: media,
                uniqueVisitors: uniqueVisitors,
                signups: signups,
                conversionRate: uniqueVisitors > 0 ? (signups / uniqueVisitors) * 100 : 0,
              }
            }),
          })
        }
      } else {
        logout()
      }
    } catch (err) {
      logout()
    } finally {
      setIsLoading(false)
    }
  }
  return (
    <Box mb={[4, 4, 4, 10]}>
      <VitalSpinner show={showSpinner} ease />
      {isLoading && !vitalStats && <Box height="100vh" backgroundColor="white" />}
      <AnalyticsTable />
    </Box>
  )
}

export default Anayltics
