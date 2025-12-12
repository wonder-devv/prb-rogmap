import React from 'react'
import { useTheme } from '../../../hooks/useTheme'
import { Flex, Text } from '../../elements'
import SocialIcon from '../../molecules/LandingPage/SocialIcon'
import { FacebookIcon, TwitterIcon, InstagramIcon, LinkedinIcon } from '../../../images'
import Wrapper from '../../atoms/LandingPage/Wrapper'

const Footer: React.FC = () => {
  const { colors, fonts } = useTheme()

  return (
    <Flex flexDirection="column">
      <Flex backgroundColor={colors.footerBackground} flexDirection="column" px={4}>
        <Wrapper width="100%">
          <Flex
            my={2}
            justifyContent={[
              'space-between',
              'space-between',
              'space-between',
              'space-between',
              'end',
            ]}
          >
            <Flex>
              <SocialIcon link="https://www.facebook.com/vitalcreditcard" image={FacebookIcon} />
              <SocialIcon link="https://twitter.com/vitalcreditcard" image={TwitterIcon} />
              <SocialIcon link="https://www.instagram.com/vitalcreditcard" image={InstagramIcon} />
              <SocialIcon link="https://www.linkedin.com/company/vitalcard" image={LinkedinIcon} />
            </Flex>
            <Flex flexDirection={['column', 'column', 'column', 'column', 'row']}>
              <Flex justifyContent="end">
                <Text fontFamily={fonts.secondary} fontWeight={400} fontSize="10px">
                  Copyright © VITAL Card. All Rights Reserved.
                </Text>
              </Flex>
              <Flex justifyContent="end">
                <Text fontFamily={fonts.secondary} fontWeight={400} fontSize="10px">
                  214 West 29th, 16th FL New York, NY 10001
                </Text>
              </Flex>
            </Flex>
          </Flex>
        </Wrapper>
      </Flex>
    </Flex>
  )
}

export default Footer
