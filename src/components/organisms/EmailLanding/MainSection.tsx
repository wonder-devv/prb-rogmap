import React from 'react'
import { EmailLandingImage } from '../../../images'
import EmailText from '../../molecules/EmailLanding/EmailText'
import { Flex, Text, Image } from '../../elements'
import { useTheme } from '../../../hooks/useTheme'
import { EmailLandingTypes } from '../../../types/emailTemplate'

const MainSection: React.FC<EmailLandingTypes> = ({ title, description, subText }) => {
  const { colors, fonts } = useTheme()

  return (
    <Flex flexDirection="column" mt={[4, 4, 4, 4, 6]} alignItems="center">
      <Text
        fontWeight={700}
        fontSize="26px"
        color={colors.field}
        lineHeight="29px"
        fontFamily={fonts.emailLanding}
        textAlign="center"
      >
        {title}
      </Text>
      <EmailText width={['80%', '80%', '80%', '80%', '100%']}>{description}</EmailText>
      <Flex mt={[2, 2, 2, 2, 4]}>
        <Image src={EmailLandingImage} />
      </Flex>
      <EmailText>{subText}</EmailText>
    </Flex>
  )
}

export default MainSection
