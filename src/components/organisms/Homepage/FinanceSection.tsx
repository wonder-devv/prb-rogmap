import React, { useEffect, useState } from 'react'

import { Box, Flex, Image } from '../../elements'
import { HomepageFinanceDesktop, HomepageFinanceMobile } from '../../../images'
import useCheckMobileScreen from '../../../hooks/useCheckMobileScreen'
import useVisibility from '../../../hooks/useVisibility'

import ApplyNowCTA from '../../atoms/ApplyNowCTA'
import HomepageMobileSectionImage from '../../atoms/Homepage/HomepageMobileSectionImage'
import HomepageMobileSectionSummaryWrapper from '../../atoms/Homepage/HomepageMobileSectionSummaryWrapper'
import HomepageMobileSectionWrapper from '../../atoms/Homepage/HomepageMobileSectionWrapper'
import HomepageSectionHeader from '../../atoms/Homepage/HomepageSectionHeader'
import HomepageSectionSummary from '../../atoms/Homepage/HomepageSectionSummary'
import HomepageSectionWrapper from '../../atoms/Homepage/HomepageSectionWrapper'
import SlideInAnimationWrapper from '../../atoms/SlideInAnimationWrapper'
import MobileScrollAnimationWrapper from '../../atoms/MobileScrollAnimationWrapper'

const FinanceSection: React.FC = () => {
  const [isVisible, currentElement] = useVisibility<HTMLDivElement>()
  const [animate, setAnimate] = useState(false)

  useEffect(() => {
    if (!animate && isVisible) setAnimate(true)
  }, [animate, isVisible])
  return (
    <HomepageSectionWrapper>
      {useCheckMobileScreen(800) ? (
        <MobileScrollAnimationWrapper>
          <HomepageMobileSectionWrapper>
            <HomepageSectionHeader
              gradientText="Empowered"
              nonGradientText="finance tracking"
              alignItems={['flex-start', 'center']}
            />

            <HomepageMobileSectionImage src={HomepageFinanceMobile} />

            <HomepageMobileSectionSummaryWrapper>
              <HomepageSectionSummary
                summaryText={[
                  'Real-time notifications to review card activity, manage payments, track spending, and more.',
                ]}
                linkText="Learn more about finance tracking"
                linkUrl="https://vitalusers.vitalcard.com/en/collections/3186555-managing-your-vital-account"
              />
              <ApplyNowCTA />
            </HomepageMobileSectionSummaryWrapper>
          </HomepageMobileSectionWrapper>
        </MobileScrollAnimationWrapper>
      ) : (
        <Flex flexDirection="column" alignItems="center" mt={14}>
          <SlideInAnimationWrapper animate={animate}>
            <HomepageSectionHeader
              gradientText="Empowered"
              nonGradientText="finance tracking"
              flexDirection="row"
              mr={2}
              justifyContent="center"
            />
          </SlideInAnimationWrapper>
          {/* <Box ref={currentElement} /> */}
          <SlideInAnimationWrapper animate={animate}>
            <Box mt={3}>
              <HomepageSectionSummary
                summaryText={[
                  'Real-time notifications to review card activity, manage payments, track spending, and more.',
                ]}
                linkText="Learn more about finance tracking"
                linkUrl="https://vitalusers.vitalcard.com/en/collections/3186555-managing-your-vital-account"
                alignItems="center"
                linkMarginTop={['8px']}
              />
            </Box>
          </SlideInAnimationWrapper>
          <SlideInAnimationWrapper animate={animate}>
            <ApplyNowCTA />
          </SlideInAnimationWrapper>
          <SlideInAnimationWrapper animate={animate} long>
            <Box mt={[2, 2, 4]} ref={currentElement as React.RefObject<HTMLDivElement>}>
              <Image src={HomepageFinanceDesktop} width="100vw" />
            </Box>
          </SlideInAnimationWrapper>
        </Flex>
      )}
    </HomepageSectionWrapper>
  )
}

export default FinanceSection
