import { FlexProps } from '@chakra-ui/react'
import { Flex } from '../elements'
import { MediaQueries as Mq, styled } from '../../styles/settings/theme'
import { css, keyframes } from '@emotion/react'

const slideAnimation = keyframes`
  0% {
    opacity: 0;
    transform: translateY(150px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
`

const slideAnimationLong = keyframes`
  0% {
    opacity: 0;
    transform: translateY(225px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
`

interface IBounceProps extends FlexProps {
  animate?: boolean
  long?: boolean
}

export default styled(Flex, {
  shouldForwardProp: (prop) => !['long', 'animate'].includes(prop as string),
})`
  ${Mq.xs} {
    ${(props: IBounceProps) =>
      props.animate
        ? css`
            animation: 1.8s ${props.long ? slideAnimationLong : slideAnimation}
              cubic-bezier(0.4, 0.2, 0.16, 0.98);
          `
        : 'opacity: 0'}
  }
`
