import { BoxProps } from '@chakra-ui/react'
import React, { ReactNode } from 'react'

import { MediaQueries as Mq, styled, Theme } from '../../styles/settings/theme'

import { Box } from '../elements'

interface IProps extends BoxProps {
  children: ReactNode
  className?: string
}

const BoxComponent = styled(Box)`
  transition: ${Theme.transitions.fast};
  display: grid;
  grid-gap: ${Theme.space[3]};
  align-items: center;
  justify-items: center;
  grid-template-columns: auto auto;
  ${Mq.sm} {
    display: block;
  }
`

const BoxContainer = ({ children, ...rest }: IProps) => (
  <BoxComponent {...rest}>{children}</BoxComponent>
)

export default BoxContainer
