import React, { useContext, useEffect, useState } from 'react'
import { useLinkedIn } from 'react-linkedin-login-oauth2'
import { CurrentUserContext } from '../../contexts/CurrentUserContext'
import { FacebookLogo, LinkedinLogo, TwitterLogo } from '../../images'
import { Flex, Text, Image } from '../elements'
import { formatLinkedInURL, formatTwitterURL, generateURL } from '../../utils/formatting'
import { useTheme } from '../../hooks/useTheme'

import Tooltip from '../atoms/ToolTip'
import UnstyledButton from '../atoms/UnstyledButton'
import {
  getTwitterAccessToken,
  postToFacebook,
  twitterLogin,
  verifyLinkedInToken,
} from '../../utils/api'
import { KVP, SetState } from '../../types/aliases'

// TODO: REMOVE AFTER BETA

declare global {
  interface Window {
    FB: any
  }
}

let FB = window.FB

interface ISocialSharesProps {
  redirectData?: KVP
  getVitalStats: () => Promise<void>
  setIsLoading: SetState<boolean>
  setShowModal: SetState<boolean>
  setShowErrorModal: SetState<boolean>
}

type SocialShareError =
  | {
      error: string
      errorMessage: string
    }
  | unknown

const SocialShares: React.FC<ISocialSharesProps> = ({
  redirectData,
  getVitalStats,
  setIsLoading,
  setShowModal,
  setShowErrorModal,
}) => {
  const { vitalStats } = useContext(CurrentUserContext)
  const { colors, fonts, fontSizes } = useTheme()

  const code = vitalStats?.customCode ?? vitalStats?.primaryCode ?? ''
  const needsSocialShareTrack =
    vitalStats !== null && vitalStats.numberOfShares < 2 && vitalStats.numberOfSignups < 2

  const handleShareResponse = async (data: any) => {
    if (!!data.success) {
      await getVitalStats()
      setShowModal(true)
    } else {
      handleError(null)
    }
  }

  const handleError = (error: SocialShareError) => {
    setIsLoading(false)
    console.error(error)
    setShowErrorModal(true)
  }

  const { linkedInLogin } = useLinkedIn({
    clientId: process.env.REACT_APP_LINKEDIN_CLIENT_ID!,
    redirectUri: `${window.location.origin}/social-share`,
    scope: 'r_liteprofile r_emailaddress w_member_social',
    onSuccess: (code) => {
      try {
        console.log({ code })
        setIsLoading(true)
        verifyLinkedInToken(code, handleShareResponse)
      } catch (error) {
        handleError(error)
      }
    },
    onError: (error) => {
      if (error?.error !== 'user_closed_popup') {
        handleError(error)
      }
    },
  })

  useEffect(() => {
    const parseRedirectData = async () => {
      let resetHistory = false
      try {
        switch (redirectData?.type) {
          case 'twitter':
            setIsLoading(true)
            await getTwitterAccessToken(
              redirectData?.oauth_token,
              redirectData?.oauth_verifier,
              handleShareResponse,
            )
            resetHistory = true
            break
          case 'linkedin':
            setIsLoading(true)
            await verifyLinkedInToken(redirectData?.code, handleShareResponse)
            resetHistory = true
            break
          default:
            break
        }
        !!resetHistory && window.history.replaceState(null, '')
      } catch (error) {
        handleError(error)
      }
    }
    !!redirectData?.type && parseRedirectData()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [redirectData?.type])

  const shareOnFacebook = async () => {
    try {
      if (needsSocialShareTrack && !vitalStats?.sharedOnFacebook) {
        setIsLoading(true)
        await postToFacebook(handleShareResponse)
      }
      //This is here because sometimes FB isn't set correctly, I guess its a timing issue. This seems to fix it no prob
      if (!FB) FB = window.FB

      FB?.ui?.({
        method: 'share',
        href: generateURL(code, 'facebook'),
        redirect_uri: `${
          window.location.origin.includes('localhost')
            ? 'https://www.vitalcard.com'
            : window.location.origin
        }/refer`,
        mobile_iframe: true,
      })
    } catch (error) {
      handleError(error)
    }
  }

  const shareOnTwitter = async () => {
    try {
      if (needsSocialShareTrack && !vitalStats?.sharedOnTwitter) {
        setIsLoading(true)
        await twitterLogin()
      } else {
        window.open(formatTwitterURL(code), '_blank', 'height=600,width=600')
      }
    } catch (error) {
      handleError(error)
    }
  }

  const shareOnLinkedin = () => {
    try {
      if (needsSocialShareTrack && !vitalStats?.sharedOnLinkedin) {
        linkedInLogin()
      } else {
        window.open(
          formatLinkedInURL(code),
          '_blank',
          'left=0,top=0,width=650,height=420,personalbar=0,toolbar=0,scrollbars=0,resizable=0',
        )
      }
    } catch (error) {
      handleError(error)
    }
  }

  return (
    <Flex flexDirection="column">
      <Flex mt={6} mb={2} mx={['auto', 'auto', 'auto', 'auto', 0]} style={{ position: 'relative' }}>
        <Text
          fontSize={fontSizes[3]}
          fontFamily={fonts.tertiary}
          color={colors.fontPrimary}
          lineHeight="26px"
        >
          Social media shares
        </Text>
        <Flex alignItems="center" style={{ position: 'absolute', left: '185px', bottom: -3 }}>
          <Tooltip
            label="social shares"
            message={
              'A share on the public feed of these social media channels- Facebook, Twitter and LinkedIn-  counts as a social media share. Private or direct messages will not be counted.'
            }
          />
        </Flex>
      </Flex>

      <Flex mx={['auto', 'auto', 'auto', 'auto', 0]}>
        <UnstyledButton mr={3} ml={[0, 3, 3, 3, 0]} onClick={shareOnFacebook}>
          <Image src={FacebookLogo} width="42px" height="42px" />
        </UnstyledButton>
        <UnstyledButton mr={3} onClick={shareOnTwitter}>
          <Image src={TwitterLogo} width="42px" height="42px" />
        </UnstyledButton>
        <UnstyledButton onClick={shareOnLinkedin}>
          <Image src={LinkedinLogo} width="42px" height="42px" />
        </UnstyledButton>
      </Flex>
    </Flex>
  )
}

export default React.memo(SocialShares)
