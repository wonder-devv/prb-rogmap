import React, { ReactNode } from 'react'

import { Flex } from '../elements'

interface IApplicationSectionWrapperProps {
  children: ReactNode
}

const ApplicationSectionWrapper: React.FC<IApplicationSectionWrapperProps> = ({ children }) => {
  return (
    <Flex flexDirection="column" maxWidth="660px" width="100%" mx="auto">
      {children}
    </Flex>
  )
}

export default ApplicationSectionWrapper
