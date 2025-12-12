import { FlexProps } from '@chakra-ui/react'
import { InputProps } from '@rebass/forms'
import InputMask from 'react-input-mask'
import React, { useState } from 'react'

import { styled } from '../../styles/settings'
import { useTheme } from '../../hooks/useTheme'
import { MediaQueries as Mq } from '../../styles/settings/theme'
import Icon from '../atoms/Icon'

import { Flex } from '../elements'
import icons from '../icons'

interface IOutlineProps extends FlexProps {
  borderColor: string
  borderWidth: number
  hasValue: boolean
  mdPaddingRight?: string
}

interface IInputProps extends InputProps {
  mask?: string
  hasError?: boolean
  mdPaddingRight?: string
  endAdornment?: string
  endAdornmentAction?: () => void
  isNumeric?: boolean
}

const InputOutline = styled(Flex, {
  shouldForwardProp: (prop) =>
    !['hasValue', 'mdPaddingRight', 'isNumeric'].includes(prop as string),
})<IOutlineProps>`
  border-style: solid;
  // box-shadow: inset 0px 3px 4px rgba(0, 0, 0, 0.08);
  border-radius: 14px;
  border-width: ${(props) => props.borderWidth}px;
  border-color: ${(props) => props.borderColor};

  input {
    padding-top: ${(props) => (props.hasValue ? '33px' : '24px')};
    padding-bottom: ${(props) => (props.hasValue ? '15px' : '24px')};
    font-size: 20px;

    ${Mq.md} {
      padding-right: ${(props) => props.mdPaddingRight ?? 0};
    }
  }
`

const EndAdornment = styled(Flex)`
  align-items: center;
  justify-content: center;
  padding: 24px;
  background-color: #f8f8f8;
  border-top-right-radius: 14px;
  border-bottom-right-radius: 14px;
  border-left: 1px solid #f0f0f0;
  cursor: pointer;
`

const Input: React.FC<IInputProps> = (props) => {
  const { colors } = useTheme()
  const [focused, setFocused] = useState(false)
  const { type, hasError, endAdornment, endAdornmentAction = () => {}, isNumeric, ...rest } = props

  return (
    <InputOutline
      borderColor={
        props.hasError ? colors.darkBlue : focused ? colors.darkBlue : colors.fieldBorder
      }
      borderWidth={1}
      backgroundColor={colors.lightGrey}
      hasValue={!!props.value}
      width="100%"
      mdPaddingRight={props.mdPaddingRight}
    >
      <InputMask
        mask={props.mask ?? ''}
        inputMode={isNumeric ? 'numeric' : undefined}
        type={type === 'currency' ? 'text' : type}
        {...rest}
        height="auto"
        width="100%"
        size={undefined}
        color={props.value ? colors.fontPrimary : colors.fontTertiary}
        onFocus={(e) => {
          setFocused(true)
          props.onFocus?.(e)
        }}
        onBlur={(e) => {
          setFocused(false)
          props.onBlur?.(e)
        }}
        style={props.endAdornment ? { ...props.style, border: 'none' } : {}}
      />

      {!!endAdornment ? (
        <EndAdornment onClick={endAdornmentAction}>
          <Icon icon={icons[endAdornment]} ignoreWrapper />
        </EndAdornment>
      ) : null}
    </InputOutline>
  )
}

export default Input
