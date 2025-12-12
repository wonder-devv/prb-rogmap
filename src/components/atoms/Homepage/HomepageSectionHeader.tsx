import React from 'react'
import { FlexProps } from '@chakra-ui/react'

import { Flex } from '../../elements'
import GradientText from '../GradientText'
import HomepageHeaderText from './HomepageHeaderText'

interface IProps extends FlexProps {
  gradientText: string
  nonGradientText: string
}

const HomepageSectionHeader: React.FC<IProps> = ({
  gradientText,
  nonGradientText,
  flexDirection = 'column',
  mr = '0px',
  textAlign,
  justifyContent,
  alignItems,
}) => {
  return (
    <Flex
      flexDirection={flexDirection}
      width="100%"
      pl={[4, 0]}
      justifyContent={justifyContent}
      alignItems={alignItems}
    >
      <GradientText
        fontSize={['32px', '32px', '32px', '32px', '32px', '32px', '32px', '48px']}
        mr={mr}
        textAlign={textAlign}
      >
        {gradientText}
      </GradientText>
      <HomepageHeaderText
        fontSize={['32px', '32px', '32px', '32px', '32px', '32px', '32px', '48px']}
        textAlign={textAlign}
      >
        {nonGradientText}
      </HomepageHeaderText>
    </Flex>
  )
}

export default HomepageSectionHeader
