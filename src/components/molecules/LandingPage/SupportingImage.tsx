import React from 'react'
import SmallText from '../../atoms/LandingPage/SmallText'
import { Flex, Box, Image } from '../../elements'
import { useTheme } from '../../../hooks/useTheme'

const SupportingImage: React.FC<{ image?: string }> = ({ children, image }) => {
  const { colors } = useTheme()
  return (
    <Flex flexDirection={['row', 'row', 'row', 'row', 'column']} alignItems="center">
      <Box height="80px" width="80px">
        <Image height="100%" src={image} />
      </Box>
      <Box mt={[0, 0, 0, 0, 3]} ml={[4, 4, 4, 4, 0]} alignSelf="center">
        <SmallText color={colors.lightPurple} fontSize={['18px', '18px', '18px', '18px', '14px']}>
          {children}
        </SmallText>
      </Box>
    </Flex>
  )
}

export default SupportingImage
