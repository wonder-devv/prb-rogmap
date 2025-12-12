import { useHistory } from 'react-router-dom'
import React, { ReactNode } from 'react'

import { Path } from '../../utils/Routes'

import Button from './Button'
import UnstyledButton from './UnstyledButton'
import { ButtonProps } from '@chakra-ui/react'
import { BoxProps } from '@chakra-ui/react'

interface ILinkProps extends ButtonProps {
  path?: Path
  children: ReactNode
  openNewTab?: boolean
  button?: boolean
  externalLink?: string
  fontSizeOverride?: string
  onClickCallback?: () => void
}

const Link: React.FC<ILinkProps & BoxProps> = ({
  button,
  children,
  openNewTab,
  path,
  externalLink,
  onClickCallback,
  ...rest
}) => {
  const history = useHistory()

  const onClick = () => {
    if (path) {
      openNewTab ? window.open(path.path, '_blank') : history.push(path.path)
    }

    if (externalLink) window.open(externalLink, '_blank')

    onClickCallback?.()
  }

  const Component = button ? Button : UnstyledButton

  return (
    <Component onClick={onClick as any} {...rest} as="button">
      {children}
    </Component>
  )
}

export default Link
