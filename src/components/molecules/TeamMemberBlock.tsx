import React from 'react'

import { useTheme } from '../../hooks/useTheme'

import { Flex, Image, Text } from '../elements'

interface IImageBlockProps {
  imageSrc: string
  emphasized?: boolean
  header: string
  subHeader: string
  summary: string
  isAdvisor?: boolean
}

const TeamMemberBlock: React.FC<IImageBlockProps> = ({
  imageSrc,
  emphasized,
  header,
  subHeader,
  summary,
  isAdvisor,
}) => {
  const { colors, fonts, fontSizes } = useTheme()
  return (
    <Flex
      mb={[4, 4, 10, 14]}
      flexDirection={['column', 'column', 'column', 'row']}
      alignItems={['center', 'center', 'center', 'flex-start']}
    >
      <Image
        src={imageSrc}
        height={[100, 100, 200]}
        width={[100, 100, 200]}
        maxWidth={[100, 100, 200]}
        mr={[0, 0, 0, 8]}
        mb={[2, 2, 2, 0]}
        flex={1}
      />
      <Flex flexDirection="column" justifyContent="space-between" flex={1}>
        <Flex flexDirection="column">
          <Text
            color="black"
            textAlign={['center', 'center', 'center', 'start']}
            fontSize={
              emphasized ? [fontSizes[4], fontSizes[4], fontSizes[4], fontSizes[6]] : fontSizes[2]
            }
            fontFamily={fonts.secondary_book}
            fontWeight={400}
            lineHeight={emphasized ? '46px' : '25px'}
          >
            {header}
          </Text>
          <Text
            color={colors.black}
            fontSize={
              emphasized
                ? [fontSizes[1], fontSizes[1], fontSizes[1], fontSizes[2]]
                : isAdvisor
                ? '16px'
                : fontSizes[2]
            }
            fontFamily={isAdvisor ? fonts.secondary : fonts.secondary_book}
            textAlign={['center', 'center', 'center', 'start']}
            fontWeight={isAdvisor ? 300 : 400}
            lineHeight="36px"
          >
            {subHeader}
          </Text>
        </Flex>
        <Text
          color={colors.black}
          fontSize={emphasized ? [fontSizes[1], fontSizes[1], fontSizes[1], fontSizes[2]] : '16px'}
          fontFamily={fonts.secondary}
          textAlign={['center', 'center', 'center', 'start']}
          mt={['4px', '4px', '4px', 1]}
          lineHeight="36px"
        >
          {summary}
        </Text>
      </Flex>
    </Flex>
  )
}

export default TeamMemberBlock
