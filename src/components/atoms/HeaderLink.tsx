import React from 'react'
import { TextProps } from '@chakra-ui/react'

import { Path } from '../../utils/Routes'
import { useTheme } from '../../hooks/useTheme'

import { Text } from '../elements'
import Link from './Link'

interface IHeaderLinkProps extends TextProps {
  label: string
  externalLink?: string
  path?: Path
  color?: string
  onClickCallback?: () => void
  linkStyles?: any
  id?: string
}

const HeaderLink: React.FC<IHeaderLinkProps> = ({
  label,
  externalLink,
  path,
  color,
  onClickCallback,
  linkStyles,
  id,
  ...rest
}) => {
  const { colors, fonts, fontSizes } = useTheme()
  return (
    <Link
      path={path}
      externalLink={externalLink}
      onClickCallback={onClickCallback}
      {...linkStyles}
      id={id}
    >
      <Text
        color={color ?? colors.black}
        fontFamily={fonts.secondary_book}
        fontSize={fontSizes[3]}
        fontWeight={300}
        {...rest}
      >
        {label}
      </Text>
    </Link>
  )
}

export default HeaderLink
