import React, { useEffect } from 'react'
import { styled } from '../../styles/settings/theme'

import { Flex, Image, Text } from '../elements'
import icons from '../icons'
import Icon from '../atoms/Icon'
import ModalButton from '../molecules/ModalButton'
import { useTheme } from '../../hooks/useTheme'
import { savePlaidAccounts } from '../../utils/api'
import { Maybe } from '../../types'
import { PlaidDecisionData } from '../atoms/PlaidLink'
import CustomModal from './CustomModal'
import { getInitialsFromName } from '../../utils/helpers'

const BankIcon = styled(Flex)`
  height: 36px;
  width: 36px;
  background: #f8f8f8;
  border: 2px solid #ffffff;
  box-shadow: 0px 10px 16px rgba(0, 0, 0, 0.11);
  border-radius: 50%;
`
interface IKeepPlaidBankModalProps {
  bankData: PlaidDecisionData
  open: boolean
  MembersId?: Maybe<string>
}

const KeepPlaidBankModal: React.FC<IKeepPlaidBankModalProps> = ({ bankData, open, MembersId }) => {
  const { colors, fonts, fontSizes } = useTheme()
  const [showModal, setShowModal] = React.useState(open)

  useEffect(() => {
    setShowModal(open)
  }, [open])

  const handleClose = (saveAsBank: boolean = false) => {
    setShowModal(false)
    savePlaidAccounts(MembersId, saveAsBank)
  }

  const BankInitials = styled(Text)`
    background-image: linear-gradient(#3fd9ff -21.75%, #1080bf 100%);
    background-clip: text;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    line-height: 1;
  `

  return (
    <CustomModal open={showModal} onClose={() => handleClose(false)}>
      <Flex flexDirection="column" alignItems="center" justifyContent="center" py={6}>
        <Flex mb={2}>
          <Icon icon={icons['ic_bank']} ignoreWrapper height={67} />
        </Flex>
        <Text maxWidth={200} textAlign="center" mb={1} fontFamily={fonts.primary_medium}>
          Keep this account linked to your VITAL Card?
        </Text>
        <Text
          mt={1}
          mb={2}
          maxWidth={230}
          textAlign="center"
          fontSize={[fontSizes[0]]}
          fontFamily={fonts.secondary_book}
          fontWeight="normal"
          color={colors.header}
        >
          During your application you linked this bank account.
        </Text>
        <Flex alignItems="center" mb={3}>
          <BankIcon justifyContent="center" alignItems="center">
            {!!bankData?.bankLogoBlob ? (
              <Image
                src={`data:image/png;base64,${bankData?.bankLogoBlob}`}
                width="28px"
                height="28px"
              />
            ) : (
              <BankInitials fontFamily={fonts.secondary_book}>
                {getInitialsFromName(bankData?.institutionName ?? '')}
              </BankInitials>
            )}
          </BankIcon>

          <Flex flexDirection="column">
            <Text
              ml={1}
              fontFamily={fonts.secondary_book}
              fontWeight="normal"
              color={colors.header}
            >
              {bankData?.institutionName}
            </Text>
            <Text
              ml={1}
              fontFamily={fonts.secondary_book}
              fontSize={12}
              fontWeight="normal"
              color={colors.header}
            >
              ... {bankData?.mask}
            </Text>
          </Flex>
        </Flex>
        <ModalButton onClick={() => handleClose(true)} color={colors.babyBlue} mb={1}>
          Keep the same account
        </ModalButton>
        <ModalButton
          onClick={() => handleClose(false)}
          color={colors.fontPrimary}
          mt="4px"
          px="4px"
          pt="9px"
          pb={1}
          btnType="light"
        >
          Link a different account later
        </ModalButton>
      </Flex>
    </CustomModal>
  )
}

export default KeepPlaidBankModal
