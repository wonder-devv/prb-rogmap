import React from 'react'

import { useTheme } from '../../hooks/useTheme'

import { Flex, Text } from '../elements'

interface IContentBlock {
  content: string
  noMargin?: boolean
}

interface IGreyContentBoxProps {
  title: string
  content: IContentBlock[]
}

const GreyContentBox: React.FC<IGreyContentBoxProps> = ({ title, content }) => {
  const { colors, fonts, fontSizes } = useTheme()
  return (
    <Flex
      backgroundColor={colors.lightGrey}
      mt={[4, 4, 8]}
      py={[3, 4, 8]}
      px={[3, 3, 3, 6, 8, 10, 18, 30]}
      flexDirection="column"
    >
      <Text mb={[2, 2, 4]} color={colors.black}>
        <h3>{title}</h3>
      </Text>

      {content.map((c) => (
        <Text
          mb={c.noMargin ? 0 : [2, 2, 4]}
          fontSize={[fontSizes[1], fontSizes[2], fontSizes[3]]}
          color={colors.black}
          fontWeight={300}
          fontFamily={fonts.secondary}
          key={c.content}
        >
          {c.content}
        </Text>
      ))}
    </Flex>
  )
}

export default GreyContentBox
