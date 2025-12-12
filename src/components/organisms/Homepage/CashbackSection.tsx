import React, { useEffect, useState } from 'react'

import { Box, Flex, Image } from '../../elements'
import { HomepageCashbackDesktop, HomepageCashbackMobile } from '../../../images'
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
import SlideInAnimationWrapper from '../../atoms/SlideInAnimationWrapper'
import MobileScrollAnimationWrapper from '../../atoms/MobileScrollAnimationWrapper'

const CashbackSection: React.FC = () => {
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
              gradientText="1.5% Cash back"
              nonGradientText="on all purchases"
              alignItems={['flex-start', 'center']}
            />

            <HomepageMobileSectionImage src={HomepageCashbackMobile} />

            <HomepageMobileSectionSummaryWrapper>
              <HomepageSectionSummary
                summaryText={[
                  'Get even more with referrals. Unlock 2% or 3% cash back on a recurring basis with 5 or 10 approved signups during the rewards period. The clock resets every 3 months.',
                ]}
                linkText="Learn more about credit rewards"
                linkUrl="https://vitalusers.vitalcard.com/en/articles/5688149-how-do-i-earn-vital-credit-rewards"
              />
              <ApplyNowCTA />
            </HomepageMobileSectionSummaryWrapper>
          </HomepageMobileSectionWrapper>
        </MobileScrollAnimationWrapper>
      ) : (
        <Flex justifyContent="flex-start" alignItems={['center', 'center', 'center', 'center']}>
          <Box ref={currentElement as React.RefObject<HTMLDivElement>} />
          <SlideInAnimationWrapper animate={animate} long>
            <Image src={HomepageCashbackDesktop} width="100vw" />
          </SlideInAnimationWrapper>

          <HomepageWebSectionSummaryWrapper
            maxWidth={['auto', 'auto', 'auto', '288px', '328px', '368px', '460px', '700px']}
            verticalPosition={25}
            horizontalPosition={65}
          >
            <HomepageContent
              gradientText="1.5% Cash back"
              nonGradientText="on all purchases"
              summaryText={[
                'Get even more with referrals. Unlock 2% or 3% cash back on a recurring basis with 5 or 10 approved signups during the rewards period. The clock resets every 3 months.',
              ]}
              linkText="Learn more about cash back"
              linkUrl="https://vitalusers.vitalcard.com/en/articles/5687444-understanding-vital-rewards-and-vital-cash"
              animate={animate}
            />
          </HomepageWebSectionSummaryWrapper>
        </Flex>
      )}
    </HomepageSectionWrapper>
  )
}

export default CashbackSection
