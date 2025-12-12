import React from 'react'

import { Text } from '../elements'
import { styled, Theme } from '../../styles/settings'
import { TextProps } from '@chakra-ui/react'

const TextComponent = styled(Text)`
  display: block;
  white-space: initial;
  font-family: ${Theme.fonts.primary_medium};
  font-size: ${Theme.fontSizes[4]};
`

const BlogTitle: React.FC<TextProps> = (props) => {
  return <TextComponent {...props} />
}

export default BlogTitle
