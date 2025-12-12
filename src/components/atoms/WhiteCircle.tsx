import { FlexProps } from '@chakra-ui/react'

import { styled } from '../../styles/settings'
import { Flex } from '../elements'

export default styled(Flex)<FlexProps>`
  width: ${(props) => props.width ?? 20}px;
  height: ${(props) => props.height ?? 20}px;
  border-radius: 100%;
  background-color: white;
  box-shadow: 0px 10px 16px rgba(0, 0, 0, 0.11);
  position: relative;
`
