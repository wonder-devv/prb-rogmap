import React from 'react'

import { Box, Flex } from '../../elements'
import HomepageSectionHeader from '../../atoms/Homepage/HomepageSectionHeader'
import HomepageSectionSummary from '../../atoms/Homepage/HomepageSectionSummary'
import ApplyNowCTA from '../../atoms/ApplyNowCTA'
import SlideInAnimationWrapper from '../../atoms/SlideInAnimationWrapper'

interface IProps {
  summaryText: string[]
  linkText: string
  linkUrl: string
  gradientText: string
  nonGradientText: string
  linkMarginTop?: string[]
  animate?: boolean
}

const HomepageContent: React.FC<IProps> = ({
  summaryText,
  linkText,
  linkUrl,
  gradientText,
  nonGradientText,
  linkMarginTop,
  animate = false,
}) => {
  return (
    <Flex justifyContent="center" flexDirection="column" alignItems="flex-start">
      <SlideInAnimationWrapper animate={animate}>
        <HomepageSectionHeader gradientText={gradientText} nonGradientText={nonGradientText} />
      </SlideInAnimationWrapper>

      <SlideInAnimationWrapper animate={animate} flexDirection="column" width="100%">
        <Box mt={[0, 0, 0, 1, 2, 2, 4]} width="100%">
          <HomepageSectionSummary
            summaryText={summaryText}
            linkText={linkText}
            linkUrl={linkUrl}
            linkMarginTop={linkMarginTop}
          />
        </Box>
        <Flex width="100%" mt={[0, 0, 0, 0, 0, 0, 2]}>
          <ApplyNowCTA />
        </Flex>
      </SlideInAnimationWrapper>
    </Flex>
  )
}

export default HomepageContent
