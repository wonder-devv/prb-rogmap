import { animateScroll as scroll } from 'react-scroll'
import React, { ReactNode, useEffect } from 'react'

import { Flex } from '../elements'

interface IStaticContentWrapperProps {
  children: ReactNode
}

const StaticContentWrapper: React.FC<IStaticContentWrapperProps> = ({ children }) => {
  useEffect(() => {
    scroll.scrollTo(0, {
      duration: 300,
      delay: 0,
      smooth: true,
    })
  }, [])
  return (
    <Flex
      mb={[3, 3, 3, 4, 6]}
      mx="auto"
      px={[4, 4, 6, 6, 6, 0]}
      flexDirection="column"
      justifyContent="center"
      maxWidth="905px"
      style={{ position: 'relative' }}
    >
      {children}
    </Flex>
  )
}

export default StaticContentWrapper
