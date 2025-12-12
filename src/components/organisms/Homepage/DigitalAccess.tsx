import React, { useEffect, useState } from 'react'

import { Box, Flex, Image } from '../../elements'
import { HomepageDigitalDesktop, HomepageDigitalMobile } from '../../../images'
import useCheckMobileScreen from '../../../hooks/useCheckMobileScreen'
import useVisibility from '../../../hooks/useVisibility'

import ApplyNowCTA from '../../atoms/ApplyNowCTA'
import GradientText from '../../atoms/GradientText'
import HomepageContent from '../../molecules/Homepage/HomepageContent'
import HomepageHeaderText from '../../atoms/Homepage/HomepageHeaderText'
import HomepageMobileSectionImage from '../../atoms/Homepage/HomepageMobileSectionImage'
import HomepageMobileSectionSummaryWrapper from '../../atoms/Homepage/HomepageMobileSectionSummaryWrapper'
import HomepageMobileSectionWrapper from '../../atoms/Homepage/HomepageMobileSectionWrapper'
import HomepageSectionSummary from '../../atoms/Homepage/HomepageSectionSummary'
import HomepageSectionWrapper from '../../atoms/Homepage/HomepageSectionWrapper'
import HomepageWebSectionSummaryWrapper from '../../atoms/Homepage/HomepageWebSectionSummaryWrapper'
import SlideInAnimationWrapper from '../../atoms/SlideInAnimationWrapper'
import MobileScrollAnimationWrapper from '../../atoms/MobileScrollAnimationWrapper'

const DigitalAccess: React.FC = () => {
  const [isVisible, currentElement] = useVisibility<HTMLDivElement>()
  const [animate, setAnimate] = useState(false)

  useEffect(() => {
    if (!animate && isVisible) setAnimate(true)
  }, [animate, isVisible])
  return (
    <HomepageSectionWrapper>
      {useCheckMobileScreen(900) ? (
        <MobileScrollAnimationWrapper>
          <HomepageMobileSectionWrapper>
            <Flex flexDirection="column">
              <GradientText
                fontSize={['32px', '32px', '32px', '32px', '32px', '32px', '48px']}
                textAlign={['start', 'center', 'center', 'start']}
              >
                Easy digital access
              </GradientText>
              <HomepageHeaderText
                fontSize={['24px', '24px', '24px', '24px', '48px']}
                textAlign={['start', 'center', 'center', 'start']}
              >
                Fully customized experience
              </HomepageHeaderText>
            </Flex>

            <HomepageMobileSectionImage src={HomepageDigitalMobile} />

            <HomepageMobileSectionSummaryWrapper>
              <HomepageSectionSummary
                summaryText={[
                  'Replace cards, schedule payments, manage notifications, personalize credit alerts, freeze cards, and more.',
                ]}
                linkText="Learn more about our digital tools"
                linkUrl="https://vitalusers.vitalcard.com/en/articles/5719646-what-are-the-vital-app-s-digital-features-and-tools"
              />
              <ApplyNowCTA />
            </HomepageMobileSectionSummaryWrapper>
          </HomepageMobileSectionWrapper>
        </MobileScrollAnimationWrapper>
      ) : (
        <Flex
          justifyContent="flex-start"
          alignItems={['center', 'center', 'center', 'center']}
          mt={6}
        >
          <SlideInAnimationWrapper animate={animate}>
            <Image src={HomepageDigitalDesktop} width="100vw" />
          </SlideInAnimationWrapper>
          <Box ref={currentElement as React.RefObject<HTMLDivElement>} />
          <HomepageWebSectionSummaryWrapper verticalPosition={40} horizontalPosition={60}>
            <HomepageContent
              gradientText="Easy digital access"
              nonGradientText="Fully customized experience"
              summaryText={[
                'Replace cards',
                'Schedule payments',
                'Manage notifications',
                'Personalize credit alerts',
                'Freeze cards,',
                'And more',
              ]}
              linkText="Learn more about our digital tools"
              linkUrl="https://vitalusers.vitalcard.com/en/articles/5719646-what-are-the-vital-app-s-digital-features-and-tools"
              animate={animate}
            />
          </HomepageWebSectionSummaryWrapper>
        </Flex>
      )}
    </HomepageSectionWrapper>
  )
}

export default DigitalAccess
