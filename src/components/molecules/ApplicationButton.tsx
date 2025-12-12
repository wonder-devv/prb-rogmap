import React from 'react'
import { ButtonProps } from '@chakra-ui/react'
import Button from '../atoms/Button'

interface IApplicationButtonProps extends ButtonProps {
  text?: string
}

const ApplicationButton: React.FC<IApplicationButtonProps> = ({ text, ...buttonProps }) => (
  <Button mx="auto" type="submit" key="button" {...buttonProps} fontSize={20}>
    {text}
  </Button>
)

export default ApplicationButton
