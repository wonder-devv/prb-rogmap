import React, { ReactNode } from 'react'
import { BoxProps } from '@chakra-ui/react'

import { styled, Theme } from '../../styles/settings/theme'

import { Flex } from '../elements'

interface IProps extends BoxProps {
  children: ReactNode
  className?: string
}

const Container = styled(Flex)`
  transition: ${Theme.transitions.fast};
`

const ContentContainer = ({ children, ...rest }: IProps) => (
  <Container
    justifyContent="center"
    flex={1}
    pt={3}
    pb={8}
    px={[0, 0, 0, 6, 8, 14, 18, 30]}
    {...rest}
  >
    {children}
  </Container>
)

export default ContentContainer
