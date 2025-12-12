import React, { useEffect, useState } from 'react'

import { Box, Flex, Image } from '../../elements'
import { HomepageFutureDesktop, HomepageFutureMobile } from '../../../images'
import useCheckMobileScreen from '../../../hooks/useCheckMobileScreen'
import useVisibility from '../../../hooks/useVisibility'

import ApplyNowCTA from '../../atoms/ApplyNowCTA'
import GradientText from '../../atoms/GradientText'
import HomepageHeaderText from '../../atoms/Homepage/HomepageHeaderText'
import HomepageMobileSectionWrapper from '../../atoms/Homepage/HomepageMobileSectionWrapper'
import HomepageSectionWrapper from '../../atoms/Homepage/HomepageSectionWrapper'
import SlideInAnimationWrapper from '../../atoms/SlideInAnimationWrapper'
import MobileScrollAnimationWrapper from '../../atoms/MobileScrollAnimationWrapper'

const MetalCardSection: React.FC = () => {
  const [isVisible, currentElement] = useVisibility<HTMLDivElement>()
  const [animate, setAnimate] = useState(false)

  useEffect(() => {
    if (!animate && isVisible) setAnimate(true)
  }, [animate, isVisible])
  return (
    <HomepageSectionWrapper>
      {useCheckMobileScreen() ? (
        <MobileScrollAnimationWrapper>
          <HomepageMobileSectionWrapper>
            <GradientText
              fontSize={['32px', '32px', '32px', '32px', '32px', '32px', '48px']}
              textAlign="center"
            >
              bold metal style
            </GradientText>

            <HomepageHeaderText fontSize={['14px', '14px', '24px']} textAlign="center" mt={1}>
              VITAL makes a statement in your wallet
            </HomepageHeaderText>

            <HomepageHeaderText fontSize={['14px', '14px', '24px']} textAlign="center" mt={1}>
              with a sleek metal card design
            </HomepageHeaderText>

            <Box mt={6}>
              <Image src={HomepageFutureMobile} width="100%" />
            </Box>
            <ApplyNowCTA />
          </HomepageMobileSectionWrapper>
        </MobileScrollAnimationWrapper>
      ) : (
        <Flex flexDirection="column" alignItems="center" mb={14} mt={8}>
          <SlideInAnimationWrapper animate={animate}>
            <GradientText fontSize={['32px', '32px', '32px', '32px', '32px', '32px', '48px']}>
              bold metal style
            </GradientText>
          </SlideInAnimationWrapper>

          <SlideInAnimationWrapper animate={animate} flexDirection="column">
            <HomepageHeaderText fontSize={['14px', '24px']} textAlign="center">
              VITAL makes a statement in your wallet
            </HomepageHeaderText>
            <HomepageHeaderText fontSize={['14px', '24px']} textAlign="center">
              with a sleek metal card design
            </HomepageHeaderText>
          </SlideInAnimationWrapper>
          <Box ref={currentElement as React.RefObject<HTMLDivElement>} />
          <SlideInAnimationWrapper animate={animate} long flexDirection="column">
            <Box mt={10}>
              <Image src={HomepageFutureDesktop} width="100vw" />
            </Box>
            <ApplyNowCTA />
          </SlideInAnimationWrapper>
        </Flex>
      )}
    </HomepageSectionWrapper>
  )
}

export default MetalCardSection
