import React from 'react'
import { useTheme } from '../../../hooks/useTheme'

import { Box, Flex, Text } from '../../elements'
import Icon from '../Icon'
import icons from '../../icons'
import Link from '../../atoms/Link'
import { FlexProps } from '@chakra-ui/react'

interface IProps extends FlexProps {
  summaryText: string[]
  linkText: string
  linkUrl: string
  summaryFontSize?: string[]
  linkMarginTop?: string[]
}

const HomepageSectionSummary: React.FC<IProps> = ({
  summaryText,
  linkText,
  linkUrl,
  summaryFontSize = ['20px'],
  linkMarginTop = [1, 1, 1, 1, 1, 1, 4],
  alignItems = 'flex-start',
}) => {
  const { colors, fonts } = useTheme()
  return (
    <Flex
      flexDirection="column"
      height="100%"
      justifyContent="space-between"
      alignItems={alignItems}
    >
      {summaryText.map((text) => (
        <Text
          key={text}
          fontFamily={fonts.secondary_book}
          fontSize={summaryFontSize}
          lineHeight="36px"
        >
          {text}
        </Text>
      ))}

      <Link externalLink={linkUrl}>
        <Flex alignItems="center" height="100%" mt={linkMarginTop}>
          <Text
            fontFamily={fonts.secondary_book}
            color={colors.linkBlue}
            fontSize="16px"
            lineHeight="36px"
          >
            {linkText}
          </Text>

          <Box pt="2px" ml={1}>
            <Icon icon={icons['ic_chevron_right_blue']} width={10} height={6} />
          </Box>
        </Flex>
      </Link>
    </Flex>
  )
}

export default HomepageSectionSummary
