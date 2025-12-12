import { Helmet } from 'react-helmet'
import React, { useEffect, useContext, useState } from 'react'
import { useHistory, useLocation } from 'react-router-dom'

import { AuthContext } from '../../contexts/AuthContext'
import { Box, Flex, Text } from '../elements'
import {
  content,
  qualifiesForCustomLink,
  qualifiesForPremiumColors,
  title,
} from '../../utils/rewards'
import { CurrentUserContext } from '../../contexts/CurrentUserContext'
import {
  getAnalyticsData,
  getCalculatorVariables,
  getLeaderboard,
  memberRetrieve,
} from '../../utils/api'
import { scrollToTop } from '../../utils/helpers'
import { useTheme } from '../../hooks/useTheme'
import { useVitalSpinner } from '../../hooks/useVitalSpinner'
import { paths } from '../../utils/Routes'

import Icon from '../atoms/Icon'
import DirectShares from '../molecules/DirectShares'
import PremiumCardsImageBlock from '../molecules/PremiumCardsImageBlock'
import ReferralLink from '../molecules/ReferralLink'
import ReferralSummary from '../organisms/ReferralSummary'
import RewardsCarousel from '../molecules/RewardsCarousel'
import SocialShares from '../molecules/SocialShares'
import VitalSpinner from '../atoms/VitalSpinner'
import Link from '../atoms/Link'
import icons from '../icons'
import { styled, MediaQueries as Mq } from '../../styles/settings'
import SocialShareModal from '../molecules/SocialShareModal'
import GeneralErrorModal from '../molecules/GeneralErrorModal'
import { formatNumber } from '../../utils/formatting'

// TODO: REMOVE AFTER BETA

const AnalyticsDetailsDesktop = styled(Flex)`
  display: none;

  ${Mq.xs} {
    display: flex;
  }
`

const AnalyticsDetailsMobile = styled(Flex)`
  display: flex;

  ${Mq.xs} {
    display: none;
  }
`

const Dashboard: React.FC = () => {
  const [isLoading, setIsLoading] = useState(true)
  const [showSocialSharesModal, setShowSocialSharesModal] = useState(false)
  const [showErrorModal, setShowErrorModal] = useState(false)
  const [showSpinner, setShowSpinner] = useVitalSpinner(false, { withScroll: false })
  const {
    vitalStats,
    setVitalStats,
    leaderBoard,
    setLeaderBoard,
    isNewUser,
    isPasswordReset,
    setIsNewUser,
    setIsPasswordReset,
    calculatorVariables,
    setCalculatorVariables,
    analytics,
    setAnalytics,
    setRank,
  } = useContext(CurrentUserContext)
  const location = useLocation()
  const { redirectData } = (location?.state as any) ?? {}
  const history = useHistory()

  const { logout } = useContext(AuthContext)
  const { colors, fonts, fontSizes } = useTheme()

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
    if (!vitalStats) {
      getVitalStats()
    }
  }, [vitalStats])

  useEffect(() => {
    if (!leaderBoard) {
      getLeaderboardData()
    }
  }, [leaderBoard])

  useEffect(() => {
    if (!!vitalStats && !!leaderBoard) {
      setIsLoading(false)
    }
  }, [vitalStats, leaderBoard])

  useEffect(() => {
    if (!calculatorVariables) {
      getCalculatorVariablesData()
    }
  }, [calculatorVariables])

  useEffect(() => {
    if (!analytics) {
      getAnalytics()
    }
  }, [analytics])

  const getVitalStats = async () => {
    setIsLoading(true)
    try {
      const memberRetrieveResponse = await memberRetrieve()
      if (memberRetrieveResponse.status === 401) {
        logout()
      } else if (memberRetrieveResponse.status === 200) {
        const responseJSON = await memberRetrieveResponse.json()
        const vitalStats = responseJSON.data?.Stats
        const user = responseJSON.data?.User
        const settings = responseJSON.data?.Settings
        if (vitalStats !== null && user !== null) {
          setVitalStats({
            sharedOnFacebook: vitalStats?.SharedOnFacebook ?? false,
            sharedOnTwitter: vitalStats?.SharedOnTwitter ?? false,
            sharedOnLinkedin: vitalStats?.SharedOnLinkedIn ?? false,
            primaryCode: user?.CodePrimary,
            customCode: user?.CodeCustom,
            vitalScore: vitalStats?.VitalScorePending,
            numberOfShares: vitalStats?.NumShares ?? 0,
            numberOfSignups: vitalStats?.NumSignups ?? 0,
            preferredCardColor: settings?.PreferredCardColor,
            waitlistReferrals: vitalStats?.WaitlistReferrals ?? 0,
          })
        }

        if (user !== null) {
          !!user.IsNew && setIsNewUser(!!user.IsNew)
          !!user.IsPasswordReset && setIsPasswordReset(!!user.IsPasswordReset)
        }
      } else {
        logout()
      }
    } catch (err) {
      logout()
    }
  }

  const getLeaderboardData = async () => {
    try {
      const getLeaderboardResponse = await getLeaderboard()
      if (getLeaderboardResponse.status === 401) {
        logout()
      } else if (getLeaderboardResponse.status === 200) {
        const responseJSON = await getLeaderboardResponse.json()

        if (
          responseJSON?.data !== null &&
          responseJSON.data?.VitalNetwork !== null &&
          responseJSON.data?.VitalNetwork !== null
        ) {
          setLeaderBoard({
            topThree: responseJSON.data.VitalNetwork.map((user: Record<string, number>) => ({
              rank: user.YourRankPending,
              totalNetwork: user.TotalReferrals,
              vitalScore: user.VitalScorePending,
              isLoggedInUser: user.IsLoggedInUser,
            })),
            myNetwork: responseJSON.data.MyNetwork.map((user: Record<string, number>) => ({
              rank: user.YourRankPending,
              totalNetwork: user.TotalReferrals,
              vitalScore: user.VitalScorePending,
              isLoggedInUser: user.IsLoggedInUser,
            })),
            totalNetwork: responseJSON.data.TotalReferrals ?? 0,
            totalUsers: responseJSON.data.TotalMembers ?? 0,
          })
        }
        const loggedInUserStats = responseJSON.data.MyNetwork.find(
          (user: Record<string, number>) => user.IsLoggedInUser,
        )
        setRank(loggedInUserStats?.YourRankPending ?? 0)
      } else {
        logout()
      }
    } catch (err) {
      logout()
    }
  }

  const getCalculatorVariablesData = async () => {
    try {
      const getCalculatorVariablesResponse = await getCalculatorVariables()
      if (getCalculatorVariablesResponse.status === 401) {
        logout()
      } else if (getCalculatorVariablesResponse.status === 200) {
        const responseJSON = await getCalculatorVariablesResponse.json()
        if (responseJSON?.data !== null && responseJSON.data?.Properties !== null) {
          const variables = responseJSON.data?.Properties?.[0]
          setCalculatorVariables({
            socialPool: parseInt(variables.CalcSocialPool),
            factor: parseInt(variables.CalcFactor),
            vitalScoreTotal: parseInt(variables.CalcVitalScoreTotal),
          })
        }
      } else {
        logout()
      }
    } catch (err) {
      logout()
    }
  }

  const getAnalytics = async () => {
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
    }
  }

  const StatText = (value: string | number, label: string) => (
    <Flex flexDirection="column">
      <Text
        fontFamily={fonts.secondary_book}
        fontSize={[fontSizes[5], fontSizes[5], fontSizes[5], fontSizes[5], fontSizes[6]]}
        color="black"
      >
        {value}
      </Text>
      <Text
        fontFamily={fonts.secondary_book}
        fontSize={[fontSizes[1], fontSizes[1], fontSizes[1], fontSizes[1], fontSizes[2]]}
      >
        {label}
      </Text>
    </Flex>
  )

  const SeeDetailsLink = () => (
    <Link path={paths.analytics} alignSelf="flex-end" mt="12px">
      <Flex alignItems="center">
        <Text
          fontFamily={fonts.secondary}
          color={colors.linkBlue}
          fontSize={['16px', '16px', '16px', '16px', '18px']}
        >
          See details
        </Text>
        <Icon icon={icons['ic_arrow_right_blue']} ignoreWrapper wrapperStyle={{ marginLeft: 6 }} />
      </Flex>
    </Link>
  )

  // TODO: IMPLEMENT LAST UPDATE
  const timeSinceAnalyticsUpdate = 'just now'
  return (
    <Box mb={[4, 4, 4, 10]}>
      <VitalSpinner show={showSpinner} ease />
      {isLoading && !vitalStats && <Box height="100vh" backgroundColor="white" />}
      <Flex mx={[4, 4, 4, 4, 4, 8, 13]} flexDirection="column" alignItems="center">
        <Helmet>
          <title>Dashboard</title>
          <meta name="title" content="Dashboard" />
          <meta name="description" content="Your VITAL dashboard." />
        </Helmet>
        <Flex
          mt={10}
          justifyContent="center"
          flexDirection={[
            'column-reverse',
            'column-reverse',
            'column-reverse',
            'column-reverse',
            'row',
          ]}
          width={['auto', 'auto', 'auto', '100%']}
        >
          <Flex flexDirection="column" mx={['auto', 'auto', 'auto', 0]}>
            {vitalStats === null ? null : (
              <Text
                fontSize={[fontSizes[5], fontSizes[5], fontSizes[8]]}
                fontFamily={fonts.tertiary}
                color="#4B4B4B"
                mb={4}
                textAlign={['center', 'center', 'center', 'center', 'start']}
                mt={[8, 8, 8, 8, 0]}
                maxWidth="408px"
                mx={['auto', 'auto', 'auto', 'auto', 0]}
              >
                {title(vitalStats)}
              </Text>
            )}

            {vitalStats === null ? null : (
              <Text
                fontSize={fontSizes[2]}
                fontFamily={fonts.secondary}
                color={colors.black}
                lineHeight="36px"
                textAlign={['center', 'center', 'center', 'center', 'start']}
                maxWidth={['300px', '520px', '520px', '520px', '420px']}
                mx={['auto', 'auto', 'auto', 'auto', 0]}
              >
                {content(vitalStats)}
              </Text>
            )}
            {!!vitalStats &&
              !vitalStats?.preferredCardColor &&
              qualifiesForPremiumColors(vitalStats) && (
                <Box mt={6} mx={['auto', 'auto', 'auto', 'auto', 0]}>
                  <Link
                    button
                    width="min-content"
                    fontSizeOverride="16px"
                    height="40px"
                    onClickCallback={() => setShowSocialSharesModal(true)}
                  >
                    Choose card color
                  </Link>
                </Box>
              )}
            <SocialShares
              redirectData={redirectData}
              getVitalStats={getVitalStats}
              setIsLoading={setIsLoading}
              setShowModal={setShowSocialSharesModal}
              setShowErrorModal={setShowErrorModal}
            />
            <Flex
              flexDirection={['column', 'column', 'column', 'column', 'row']}
              mx={['auto', 'auto', 'auto', 'auto', 0]}
            >
              <DirectShares />
              <Flex flexDirection="column" ml={[0, 0, 0, 0, 2, 7]}>
                <Text
                  fontSize={fontSizes[2]}
                  fontFamily={fonts.secondary}
                  color={colors.black}
                  lineHeight="36px"
                  textAlign={['center', 'center', 'center', 'center', 'start']}
                  mt={4}
                >
                  Your share link:
                </Text>
                <ReferralLink />
                {!!vitalStats && qualifiesForCustomLink(vitalStats) && (
                  <Box mt={2} mx={['auto', 'auto', 'auto', 'auto', 0]}>
                    <Link
                      path={paths.customCode}
                      button
                      width="min-content"
                      fontSizeOverride="16px"
                      height="40px"
                    >
                      Customize Code
                    </Link>
                  </Box>
                )}
              </Flex>
            </Flex>
          </Flex>
          <Box mx={['auto', 'auto', 'auto', 'auto', 0, 0, 8]}>
            <PremiumCardsImageBlock />
          </Box>
        </Flex>
        <Box
          my={8}
          maxWidth={['953px', '953px', '953px', '953px', '953px', '953px', '1077px']}
          width="100%"
        >
          <RewardsCarousel />
        </Box>
      </Flex>
      {analytics !== null && (
        <Box
          sx={{
            background: '#FFFFFF',
            opacity: 0.8,
            boxShadow: 'inset 0px 20px 40px rgba(0, 0, 0, 0.1)',
          }}
          pt={[6, '70px']}
          pb={[6, '35px']}
        >
          <Flex justifyContent="center" flexDirection={['column', 'column', 'row']}>
            <Flex
              alignSelf={['center', 'center', 'start']}
              flexDirection="column"
              flex={[0.5, 0.5, 0.5, 0.45, 0.45, 0.35, 0.35]}
              mb={[7, 7, 0]}
            >
              <Text
                fontFamily={fonts.secondary}
                fontSize={[fontSizes[5], fontSizes[5], fontSizes[5], fontSizes[5], fontSizes[6]]}
                color="black"
              >
                Your analytics summary
              </Text>
              <Text
                fontFamily={fonts.secondary}
                fontSize={['14px', '14px', '14px', '14px', '16px']}
                color="black"
              >
                Last updated {timeSinceAnalyticsUpdate}
              </Text>
            </Flex>

            <AnalyticsDetailsDesktop
              flexDirection="column"
              flex={[0.45, 0.45, 0.45, 0.35, 0.35, 0.35, 0.3]}
            >
              <Flex justifyContent="space-between">
                {StatText(formatNumber(analytics.totalUniqueVisitors), 'Unique visitors')}
                {StatText(formatNumber(analytics.totalSignups), 'Signups')}
                {StatText(`${formatNumber(analytics.totalconversionRate)}%`, 'Conversion')}
              </Flex>
              {SeeDetailsLink()}
            </AnalyticsDetailsDesktop>

            <AnalyticsDetailsMobile
              flexDirection="column"
              flex={[0.45, 0.45, 0.45, 0.35, 0.35, 0.35, 0.3]}
            >
              <Flex justifyContent="space-around" mb={4}>
                {StatText(formatNumber(analytics.totalUniqueVisitors), 'Unique visitors')}
                {StatText(formatNumber(analytics.totalSignups), 'Signups')}
              </Flex>
              <Flex justifyContent="space-around">
                {StatText(`${formatNumber(analytics.totalconversionRate)}%`, 'Conversion')}
                {SeeDetailsLink()}
              </Flex>
            </AnalyticsDetailsMobile>
          </Flex>
        </Box>
      )}
      <ReferralSummary />
      <GeneralErrorModal open={showErrorModal} setOpen={setShowErrorModal} />
      <SocialShareModal
        open={showSocialSharesModal}
        setShowModal={setShowSocialSharesModal}
        setShowErrorModal={setShowErrorModal}
        shareCount={vitalStats?.numberOfShares}
        setIsLoading={setIsLoading}
        showCardColorSelect={
          !!vitalStats && !vitalStats?.preferredCardColor && qualifiesForPremiumColors(vitalStats)
        }
      />
    </Box>
  )
}

export default Dashboard
