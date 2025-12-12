import React from 'react'
import { useHistory } from 'react-router-dom'

import { Flex, Text } from '../elements'
import icons from '../icons'
import Icon from '../atoms/Icon'
import CustomModal from '../molecules/CustomModal'
import { useTheme } from '../../hooks/useTheme'
import Button from '../atoms/Button'

interface IPersonalInformationModalProps {
  open: boolean
  onClose: () => void
}

const PersonalInformationModal: React.FC<IPersonalInformationModalProps> = ({ open, onClose }) => {
  const { colors, fonts, fontSizes } = useTheme()
  const history = useHistory()
  return (
    <div>
      <CustomModal
        open={open}
        onClose={() => history.goBack()}
        width="620px"
        height="auto"
        lockOutsideClick
      >
        <Flex flexDirection="column" alignItems="center" justifyContent="center" my={6} px={3}>
          <Icon icon={icons['ic_application']} ignoreWrapper />
          <Text
            fontFamily={fonts.primary_medium}
            mb="4px"
            fontSize="16px"
            mt={2}
            textAlign="center"
          >
            1. Fill out the application
          </Text>
          <Text
            color={colors.header}
            fontFamily={fonts.secondary_book}
            fontSize={fontSizes[0]}
            mb={2}
            textAlign="center"
          >
            4 sections of application process will take 8 min
          </Text>
          <Icon icon={icons['ic_user_green']} ignoreWrapper />
          <Text
            fontFamily={fonts.primary_medium}
            mb="4px"
            fontSize="16px"
            mt={2}
            textAlign="center"
          >
            2. Get approved
          </Text>
          <Text
            color={colors.header}
            fontFamily={fonts.secondary_book}
            fontSize={fontSizes[0]}
            mb={2}
            textAlign="center"
          >
            Applications checked instantly
          </Text>
          <Icon icon={icons['ic_v_logo_simple']} ignoreWrapper />
          <Text
            fontFamily={fonts.primary_medium}
            fontSize="16px"
            mt={2}
            maxWidth={325}
            textAlign="center"
          >
            3. Access dashboard, share &amp; build VITAL Score; receive a VITAL Card by May 2022.
          </Text>
          <Button mt={7} onClick={onClose}>
            Agree &amp; Proceed
          </Button>
        </Flex>
      </CustomModal>
    </div>
  )
}

export default PersonalInformationModal
