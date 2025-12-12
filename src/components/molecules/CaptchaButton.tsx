import React from 'react'
import { FlexProps } from '@chakra-ui/react'
import { Flex } from '../elements'
import Captcha from '../atoms/Captcha'

interface IAnimatedSectionProps extends FlexProps {
  setCaptchaConfirmed: Function
}

const AnimatedSection: React.FC<IAnimatedSectionProps> = ({
  setCaptchaConfirmed,
  ...flexProps
}) => {
  return (
    <Flex justifyContent="center" mb={2} style={{ cursor: 'pointer' }} {...flexProps}>
      <Captcha handleChange={setCaptchaConfirmed} />
    </Flex>
  )
}

export default AnimatedSection
