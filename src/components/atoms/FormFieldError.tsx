import { ErrorMessage } from 'formik'
import React from 'react'

import { styled } from '../../styles/settings/theme'
import { useTheme } from '../../hooks/useTheme'
import icons from '../icons'

import { Flex, Text } from '../elements'
import Icon from './Icon'

const Wrapper = styled(Flex)`
  position: absolute;
  top: calc(100% + 5px);
  left: 5px;
  align-items: start;
  // opacity: 1;
  // transition: opacity 150ms cubic-bezier(0.4, 0, 0.2, 1) 250ms;
`

interface IFormFieldErrorProps {
  name: string
}

const FormFieldError: React.FC<IFormFieldErrorProps> = ({ name }) => {
  const { colors, fonts, fontSizes } = useTheme()
  return (
    <Wrapper>
      <Flex>
        <ErrorMessage
          name={name}
          render={(errorMessage) => (
            <>
              <Icon
                icon={icons['ic_form_error']}
                ignoreWrapper
                wrapperStyle={{ marginRight: 5, marginTop: '0.5rem' }}
              />
              <Text
                color={colors.darkBlue}
                fontFamily={fonts.secondary}
                fontSize={fontSizes[1]}
                fontWeight={400}
              >
                {errorMessage}
              </Text>
            </>
          )}
        />
      </Flex>
    </Wrapper>
  )
}

export default FormFieldError
