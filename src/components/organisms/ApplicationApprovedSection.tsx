import React from 'react'

import { Flex, Text } from '../elements'
import Icon from '../atoms/Icon'
import icons from '../icons'
import ApplicationFooterLinks from './ApplicationFooterLinks'
import { useTheme } from '../../hooks/useTheme'
import { styled } from '../../styles/settings/theme'
import SubText from '../atoms/SubText'
import { Image } from '../elements'
import Link from '../atoms/Link'
import { AppStoreLogo, GooglePlayLogo } from '../../images'
import { formatCurrency } from '../../utils/formatting'
import { FormData } from '../../contexts/ApplicationContext'
import { Maybe } from '../../types'

const SocialIcons = styled(Flex)`
  justify-content: flex-start;
  align-items: center;

  img {
    margin-right: 12px;
  }
`

//This component is to keep the title and Limits above the backdrop
//when showing the "Do you want to keep this Bank Selected (Plaid) Modal"

const Limits = styled(Flex)`
  z-index: 2600;
`

interface ApplicationApprovedSectionProps {
  formData: FormData
  offerAmount: Maybe<string>
  isMemberActive?: boolean
}

interface StatTextProps {
  mainFontStyle?: string[]
  subFontStyle?: string[]
  mainFontSize: string[]
  subFontSize: string[]
  text: string
  subText: Maybe<string>
  mainColor: string
  subColor: string
  mr?: number[]
}

const StatText = ({
  mainFontStyle,
  subFontStyle,
  mainFontSize,
  subFontSize,
  text,
  subText,
  mainColor,
  subColor,
  mr = [1, 3],
}: StatTextProps) => (
  <Flex mr={mr} flexDirection="column">
    <Flex>
      <Text fontWeight={300} color={mainColor} fontSize={mainFontSize} fontFamily={mainFontStyle}>
        {text}
      </Text>
    </Flex>
    <Flex>
      <div
        style={{
          borderRadius: '1rem',
          borderLeft: '4px solid #33D1F9',
          height: '65%',
          marginRight: '4px',
          marginTop: '5px',
        }}
      ></div>
      <Text
        fontWeight="normal"
        color={subColor}
        fontSize={subFontSize}
        fontFamily={subFontStyle}
        lineHeight={1.2}
      >
        {subText}
      </Text>
    </Flex>
  </Flex>
)

const ApplicationApprovedSection: React.FC<ApplicationApprovedSectionProps> = ({
  formData,
  offerAmount,
  isMemberActive,
}) => {
  const { colors, fonts, fontSizes } = useTheme()

  return (
    <React.Fragment>
      <Limits justifyContent="center" mt={6}>
        <Flex justifyContent="space-evenly" maxWidth={440} width="100%">
          <StatText
            mainFontStyle={[fonts.secondary]}
            subFontStyle={[fonts.primary]}
            mainFontSize={[fontSizes[2]]}
            subFontSize={[fontSizes[3], fontSizes[5]]}
            text="Credit limit"
            subText={formatCurrency(offerAmount)}
            mainColor={colors.black}
            subColor={colors.header}
          />
          <StatText
            mainFontStyle={[fonts.secondary]}
            subFontStyle={[fonts.primary]}
            mainFontSize={[fontSizes[2]]}
            subFontSize={[fontSizes[3], fontSizes[5]]}
            text="APR"
            subText="12.99%"
            mainColor={colors.black}
            subColor={colors.header}
          />
          <StatText
            mainFontStyle={[fonts.secondary]}
            subFontStyle={[fonts.primary]}
            mainFontSize={[fontSizes[2]]}
            subFontSize={[fontSizes[3], fontSizes[5]]}
            text="Cash back"
            subText="Forever"
            mainColor={colors.black}
            subColor={colors.header}
            mr={[0]}
          />
        </Flex>
      </Limits>
      {isMemberActive ? (
        <>
          <SubText
            mt={8}
            mb={4}
            px={[4, 0]}
            fontSize={[fontSizes[1], fontSizes[2]]}
            color={colors.black}
          >
            Download our app to start earning rewards.{' '}
            <Icon icon={icons['ic_download']} width={16} height={20} />
          </SubText>
          <Flex
            width="100%"
            mb={4}
            pb={3}
            alignItems="center"
            justifyContent="center"
            flexDirection={['column', 'column', 'column', 'column', 'column', 'column', 'row']}
          >
            {/* The spacing on these needs work */}
            <SocialIcons mt={[0, 4, 4, 4, 4, 4, 0]}>
              <Link externalLink={process.env.REACT_APP_MOBILE_APP_STORE_LINK}>
                <Image src={AppStoreLogo} width="58px" height="58px" />
              </Link>

              <Link externalLink={process.env.REACT_APP_MOBILE_PLAY_STORE_LINK}>
                <Image src={GooglePlayLogo} width="68px" height="81px" />
              </Link>
            </SocialIcons>
          </Flex>
        </>
      ) : (
        <Flex alignItems="center" my={6} py={3} flexDirection="column">
          <Text
            fontFamily={fonts.tertiary}
            fontSize={fontSizes[4]}
            color={colors.black}
            textAlign="center"
          >
            Thanks for choosing to apply while we are still in beta.
          </Text>
          <Text
            fontFamily={[fonts.secondary_book, fonts.secondary]}
            fontSize={['16px', fontSizes[2]]}
            color={colors.black}
            textAlign="center"
            maxWidth={[320, 510]}
            mt={2}
            pt={1}
          >
            We sent you login credentials for your VITAL dashboard so you can keep referring while
            we are in beta. Keep a lookout for updates from us on accessing your VITAL Card App.
          </Text>
        </Flex>
      )}
      <Flex justifyContent="center" mb={2}>
        <Text
          fontFamily={[fonts.secondary_book, fonts.secondary]}
          fontSize={['16px', fontSizes[2]]}
          color={colors.black}
          textAlign="center"
        >
          Login credentials were sent to
        </Text>
      </Flex>
      <Flex justifyContent="center" alignItems="center">
        <Flex flexDirection="column" mt={2}>
          <Flex alignItems="center">
            <Icon icon={icons['ic_phone_onboarding']} ignoreWrapper />{' '}
            <Flex ml={2} alignItems="center">
              <SubText mb={0} fontWeight={400} fontSize={['16px', '24px']} color="black">
                {formData.phoneNumber}
              </SubText>
            </Flex>
          </Flex>
          <Flex mt={3}>
            <Icon icon={icons['ic_plane_onboarding']} ignoreWrapper />{' '}
            <Flex ml={2} alignItems="center">
              <SubText mb={0} fontWeight={400} fontSize={['16px', '24px']} color="black">
                {formData.email}
              </SubText>
            </Flex>
          </Flex>
        </Flex>
      </Flex>
      <ApplicationFooterLinks noLogo />
    </React.Fragment>
  )
}

export default ApplicationApprovedSection
