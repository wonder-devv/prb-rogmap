import React from 'react'
import { TextProps } from '@chakra-ui/react'

import { useTheme } from '../../hooks/useTheme'

import { Text } from '../elements'

const SubText: React.FC<TextProps> = (props) => {
  const { fonts, fontSizes } = useTheme()
  return (
    <Text
      textAlign="center"
      mb={8}
      fontSize={fontSizes[4]}
      fontFamily={fonts.secondary}
      {...props}
    />
  )
}

export default SubText
