import { MobileView, isMobile } from 'react-device-detect'
import React, { useContext } from 'react'

import { Box, Flex, Text, Image } from '../elements'
import { CurrentUserContext } from '../../contexts/CurrentUserContext'
import { FacebookMessenger, Chat, Email } from '../../images'
import { formatEmailMessage, generateURL, shareMessageWithURL } from '../../utils/formatting'
import { useTheme } from '../../hooks/useTheme'

// TODO: REMOVE AFTER BETA

const DirectShares: React.FC = () => {
  const { vitalStats } = useContext(CurrentUserContext)
  const { colors, fonts, fontSizes } = useTheme()
  const code = vitalStats?.customCode ?? vitalStats?.primaryCode ?? ''

  const shareOnFacebookMessenger = () => {
    if (isMobile) {
      window.open(
        'fb-messenger://share?link=' +
          generateURL(code, 'messenger') +
          '&app_id=' +
          encodeURIComponent(process.env.REACT_APP_FACEBOOK_APP_ID ?? ''),
      )
    } else {
      window.open('https://m.me', '_blank')
    }
  }

  const shareOnEmail = () => {
    const subject = 'I just signed up for a social rewards card'
    const emailBody = formatEmailMessage(code)
    window.location.href = 'mailto:?subject=' + subject + '&body=' + emailBody
  }

  const shareOnSms = () => {
    const textBody = shareMessageWithURL(code)
    window.location.href = 'sms:?&body=' + textBody
  }

  return (
    <Flex flexDirection="column">
      <Text
        fontSize={fontSizes[2]}
        fontFamily={fonts.secondary}
        color={colors.black}
        lineHeight="36px"
        textAlign={['center', 'center', 'center', 'center', 'start']}
        mt={4}
        mb={1}
      >
        Share directly:
      </Text>
      <Flex justifyContent={['center', 'center', 'center', 'center', 'start']}>
        <Box ml={[0, 3, 3, 3, 0]} mr={3} onClick={shareOnFacebookMessenger}>
          <Image src={FacebookMessenger} width="42px" height="42px" style={{ cursor: 'pointer', maxWidth: '42px' }} />
        </Box>
        <Box mr={3} onClick={shareOnEmail}>
          <Image src={Email} width="42px" height="42px" style={{ cursor: 'pointer', maxWidth: '42px' }} />
        </Box>
        <MobileView>
          <Box onClick={shareOnSms}>
            <Image src={Chat} width="42px" height="42px" style={{ cursor: 'pointer', maxWidth: '42px' }} />
          </Box>
        </MobileView>
      </Flex>
    </Flex>
  )
}

export default DirectShares
