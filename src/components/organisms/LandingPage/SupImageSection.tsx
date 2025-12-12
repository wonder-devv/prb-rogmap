import React from 'react'
import SupportingImage from '../../molecules/LandingPage/SupportingImage'
import Wrapper from '../../atoms/LandingPage/Wrapper'
import { Flex, Box } from '../../elements'
import { useTheme } from '../../../hooks/useTheme'

interface ISupImageSection {
  images: Array<{ image: string; text: string }>
}

const SupImageSection: React.FC<ISupImageSection> = ({ images }) => {
  const { colors } = useTheme()
  return (
    <Flex flexGrow={1} justifyContent="end" flexDirection="column">
      <Flex backgroundColor={colors.purple} mt={3} py="36px" flexDirection="column" px={4}>
        <Wrapper width="100%">
          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: [
                'repeat(1, auto)',
                'repeat(1, auto)',
                'repeat(1, auto)',
                'repeat(1, auto)',
                'repeat(5, auto)',
              ],
              rowGap: '54px',
            }}
            justifyContent={['center', 'center', 'center', 'center', 'space-between']}
          >
            {images.map((data, index) => (
              <SupportingImage image={data.image} key={index}>
                {data.text}
              </SupportingImage>
            ))}
          </Box>
        </Wrapper>
      </Flex>
    </Flex>
  )
}

export default SupImageSection
