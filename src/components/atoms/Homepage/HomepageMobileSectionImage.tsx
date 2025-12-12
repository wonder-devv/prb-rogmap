import React from 'react'

import { Box, Image } from '../../elements'

const HomepageMobileSectionImage: React.FC<{ src: string }> = ({ src }) => {
  return (
    <Box mt={2}>
      <Image src={src} width="100%" />
    </Box>
  )
}

export default HomepageMobileSectionImage
