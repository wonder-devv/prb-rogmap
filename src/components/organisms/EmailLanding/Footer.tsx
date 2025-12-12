import React from 'react'
import { Flex } from '../../elements'
import EmailText from '../../molecules/EmailLanding/EmailText'
import FooterText from '../../molecules/EmailLanding/FooterText'
import IconContainer from '../../atoms/EmailLanding/IconContainer'
import SocialIcon from '../../molecules/EmailLanding/SocialIcon'
import { FacebookLogo, TwitterLogo, InstagramLogo, LinkedinLogo } from '../../../images'

const Footer: React.FC = () => {
  return (
    <Flex flexDirection="column" mt={10}>
      <IconContainer>
        <SocialIcon link="https://www.facebook.com/vitalcreditcard" icon={FacebookLogo} />
        <SocialIcon link="https://twitter.com/vitalcreditcard" icon={TwitterLogo} />
        <SocialIcon link="https://www.instagram.com/vitalcreditcard" icon={InstagramLogo} />
        <SocialIcon link="https://www.linkedin.com/company/vitalcard" icon={LinkedinLogo} />
      </IconContainer>
      <Flex justifyContent="center">
        <EmailText fontSize="12px" width={['90%', '90%', '80%', '70%', '70%']} lineHeight="20px">
          We sent you this email because you previously signed up for VITAL email updates. If you
          like these updates, please add hello@vitalcard.com to your address book. Unsubscribe.
        </EmailText>
      </Flex>
      <Flex
        flexDirection={['column', 'column', 'column', 'column', 'row']}
        sx={{ gap: '8px' }}
        justifyContent="center"
        my={3}
      >
        <FooterText>Copyright © VITAL Card. All Rights Reserved.</FooterText>
        <FooterText>214 West 29th, 16th FL New York, NY 10001</FooterText>
      </Flex>
    </Flex>
  )
}

export default Footer
