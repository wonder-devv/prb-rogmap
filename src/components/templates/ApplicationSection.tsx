import React, { ReactNode } from 'react'

import { Box, Flex } from '../elements'

import ApplicationButton from '../molecules/ApplicationButton'

interface IApplicationSectionProps {
  children: ReactNode
  onSubmitText: string
  onSubmit: () => void
  isButtonDisabled?: boolean
  buttonMarginTop?: number | string
  hideButton?: boolean
}

const ApplicationSection: React.FC<IApplicationSectionProps> = ({
  children,
  onSubmitText,
  onSubmit,
  isButtonDisabled = false,
  buttonMarginTop = 0,
  hideButton = false,
}) => {
  return (
    <Flex flexDirection="column">
      <Box px={[3, 4, 4, 0]}>{children}</Box>

      {!hideButton ? (
        <ApplicationButton
          text={onSubmitText}
          onClick={onSubmit}
          disabled={isButtonDisabled}
          mt={buttonMarginTop}
        />
      ) : null}
    </Flex>
  )
}

export default ApplicationSection
