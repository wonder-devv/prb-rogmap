import React, { ReactNode } from 'react'
import { FlexProps } from '@chakra-ui/react'

import { styled } from '../../styles/settings'

import { Flex } from '../elements'

const Container = styled(Flex)`
  position: relative;
  transition: margin 700ms cubic-bezier(0.4, 0, 0.2, 1) 0ms;
`

interface IFormFieldWrapperProps extends FlexProps {
  children: ReactNode
}

const FormFieldWrapper: React.FC<IFormFieldWrapperProps> = ({ children, ...flexProps }) => {
  return (
    <Container flexDirection="column" width="100%" {...flexProps}>
      {children}
    </Container>
  )
}

export default FormFieldWrapper
