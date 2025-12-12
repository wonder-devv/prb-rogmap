import React, { useEffect, useState } from 'react'

import { Box, Flex, Image } from '../../elements'
import { HomepageCreditDesktop, HomepageCreditMobile } from '../../../images'
import useCheckMobileScreen from '../../../hooks/useCheckMobileScreen'
import useVisibility from '../../../hooks/useVisibility'

import ApplyNowCTA from '../../atoms/ApplyNowCTA'
import HomepageContent from '../../molecules/Homepage/HomepageContent'
import HomepageMobileSectionImage from '../../atoms/Homepage/HomepageMobileSectionImage'
import HomepageMobileSectionSummaryWrapper from '../../atoms/Homepage/HomepageMobileSectionSummaryWrapper'
import HomepageMobileSectionWrapper from '../../atoms/Homepage/HomepageMobileSectionWrapper'
import HomepageSectionHeader from '../../atoms/Homepage/HomepageSectionHeader'
import HomepageSectionSummary from '../../atoms/Homepage/HomepageSectionSummary'
import HomepageSectionWrapper from '../../atoms/Homepage/HomepageSectionWrapper'
import HomepageWebSectionSummaryWrapper from '../../atoms/Homepage/HomepageWebSectionSummaryWrapper'
import MobileScrollAnimationWrapper from '../../atoms/MobileScrollAnimationWrapper'
import SlideInAnimationWrapper from '../../atoms/SlideInAnimationWrapper'

const CreditSection: React.FC = () => {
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
            <HomepageSectionHeader
              gradientText="Build Better Credit,"
              nonGradientText="Get Cash"
              alignItems={['flex-start', 'center']}
            />

            <HomepageMobileSectionImage src={HomepageCreditMobile} />
            <HomepageMobileSectionSummaryWrapper>
              <HomepageSectionSummary
                summaryText={[
                  'Build your best-ever credit health with personalized tools and updates. As you tone a healthier score, we celebrate your success with cash rewards.',
                ]}
                linkText="Learn more about credit rewards"
                linkUrl="https://vitalusers.vitalcard.com/en/articles/5687444-understanding-vital-rewards-and-vital-cash"
              />
              <ApplyNowCTA />
            </HomepageMobileSectionSummaryWrapper>
          </HomepageMobileSectionWrapper>
        </MobileScrollAnimationWrapper>
      ) : (
        <Flex
          justifyContent="flex-end"
          alignItems={['center', 'center', 'center', 'center']}
          mt={[0, 0, 0, 4]}
        >
          <Box ref={currentElement as React.RefObject<HTMLDivElement>} />
          <SlideInAnimationWrapper animate={animate}>
            <Image src={HomepageCreditDesktop} width="100vw" />
          </SlideInAnimationWrapper>
          <HomepageWebSectionSummaryWrapper
            maxWidth={['auto', 'auto', 'auto', '322px', '362px', '420px', '420px', '750px']}
            verticalPosition={30}
            horizontalPosition={64}
            reverse
          >
            <HomepageContent
              gradientText="Build Better Credit,"
              nonGradientText="Get Cash"
              summaryText={[
                'Build your best-ever credit health with personalized tools and updates. As you tone a healthier score, we celebrate your success with cash rewards.',
              ]}
              linkText="Learn more about credit rewards"
              linkUrl="https://vitalusers.vitalcard.com/en/articles/5687444-understanding-vital-rewards-and-vital-cash"
              animate={animate}
            />
          </HomepageWebSectionSummaryWrapper>
        </Flex>
      )}
    </HomepageSectionWrapper>
  )
}

export default CreditSection
