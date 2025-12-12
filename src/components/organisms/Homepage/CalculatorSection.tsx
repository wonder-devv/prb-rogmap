import React, { useEffect, useState } from 'react'

import { Box, Flex } from '../../elements'
import useCheckMobileScreen from '../../../hooks/useCheckMobileScreen'
import useVisibility from '../../../hooks/useVisibility'

import EarningsCalculator from '../EarningsCalculator'
import HomepageSectionHeader from '../../atoms/Homepage/HomepageSectionHeader'
import HomepageSectionSummary from '../../atoms/Homepage/HomepageSectionSummary'
import HomepageSectionWrapper from '../../atoms/Homepage/HomepageSectionWrapper'
import SlideInAnimationWrapper from '../../atoms/SlideInAnimationWrapper'
import MobileScrollAnimationWrapper from '../../atoms/MobileScrollAnimationWrapper'
import Tooltip from '../../atoms/ToolTip'

const CalculatorSection: React.FC = () => {
  const [isVisible, currentElement] = useVisibility<HTMLDivElement>()
  const [animate, setAnimate] = useState(false)

  const isMobile = useCheckMobileScreen()

  useEffect(() => {
    if (!animate && (isVisible || isMobile)) setAnimate(true)
  }, [animate, isVisible, isMobile])
  return (
    <HomepageSectionWrapper
      mt={[3, 3, 3, 3, 6, 6, 8]}
      mb={[0, 0, 13]}
      ref={currentElement as React.RefObject<HTMLDivElement>}
    >
      <Flex
        justifyContent="center"
        flexDirection={['column', 'column', 'row']}
        alignItems={['center', 'start', 'start']}
      >
        <SlideInAnimationWrapper animate={animate} width={['100%', 'auto']}>
          <Flex
            mr={[0, 0, 3, 3, 5, 7, 13]}
            width={['100%', 'auto']}
            pl={[0, 4, 0]}
            alignItems="flex-end"
          >
            <HomepageSectionHeader
              gradientText="Invite Friends,"
              nonGradientText="Earn Cash Forever"
              textAlign={['start', 'start', 'start', 'start']}
            />
            <Box ml={1} mb={[2, 2, 2, 2, 2, 2, 2, 4]}>
              <Tooltip
                place="top"
                label="earn cash forever"
                message="In order for your referrals to qualify towards your total VITAL Score, each account must be active and in good standing. Active means they spend as little as $1 per month. To be eligible for VITAL’s referral cash rewards, you’ll need to spend at least $250 each month on your VITAL Card. If you spend less than $250 in each month, you will not receive referral rewards for that month."
              />
            </Box>
          </Flex>
        </SlideInAnimationWrapper>
        <SlideInAnimationWrapper animate={animate}>
          <Box
            width={['100%', '100%', '320px', '370px', '370px', '370px', '580px']}
            maxWidth="600px"
            px={4}
            mt={[2, 2, 0]}
          >
            <HomepageSectionSummary
              summaryText={[
                'Network as usual using your VITAL  referral link. Earn serious passive income.  Share the link, get points when friends sign up and get approved.',
              ]}
              linkText="Learn more about referrals"
              linkUrl="https://vitalusers.vitalcard.com/en/articles/5688131-how-do-vital-referrals-work"
              summaryFontSize={['20px', '20px', '16px', '16px', '20px']}
              linkMarginTop={['8px']}
            />
          </Box>
        </SlideInAnimationWrapper>
      </Flex>
      {isMobile ? (
        <MobileScrollAnimationWrapper offset={300}>
          <EarningsCalculator />
        </MobileScrollAnimationWrapper>
      ) : (
        <SlideInAnimationWrapper animate={animate} long={true} flexDirection="column">
          <EarningsCalculator />
        </SlideInAnimationWrapper>
      )}
    </HomepageSectionWrapper>
  )
}

export default CalculatorSection
