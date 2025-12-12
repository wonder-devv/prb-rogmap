import React from 'react'
import Button from '../atoms/Button'
import { useTheme } from '../../hooks/useTheme'
import { ButtonProps } from '@chakra-ui/react'
import { styled } from '../../styles/settings'

interface IModalButtonProps extends ButtonProps {
  onClick: () => void
  btnType?: 'light' | 'dark'
}

const LightButton = styled(Button)<IModalButtonProps>`
  background: none;
  border: 1px solid #646363 !important;
  color: ${(props) => props.color ?? 'black'};
`

const ModalButton: React.FC<IModalButtonProps> = ({
  onClick,
  color,
  children,
  btnType = 'dark',
  ...rest
}) => {
  const { fonts, fontSizes } = useTheme()

  const Component = btnType === 'light' ? LightButton : Button

  return (
    <Component
      noRipple
      onClick={onClick}
      style={{
        WebkitTextStrokeWidth: 0.1,
        boxShadow: '0px 11px 14px 2px rgba(0, 0, 0, 0.1)',
        fontFamily: fonts.primary,
      }}
      fontSizeOverride={fontSizes[0]}
      color={color}
      width={177}
      height={40}
      {...rest}
    >
      {children}
    </Component>
  )
}

export default ModalButton
