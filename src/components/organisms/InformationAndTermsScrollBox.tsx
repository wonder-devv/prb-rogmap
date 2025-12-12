import React from 'react'

import { styled } from '../../styles/settings'

import { Box, Text } from '../elements'
import SubText from '../atoms/SubText'

interface IInformationAndTermsScrollBoxProps {
  visible: boolean
}

const ScrollBox = styled(Box)`
  width: 100%;
  overflow-y: scroll;
  background: #fafafa;
  transition: 0.6s ease-in-out;
`

const InformationAndTermsScrollBox: React.FC<IInformationAndTermsScrollBoxProps> = ({
  visible,
}) => {
  return (
    <ScrollBox mb={3} py={visible ? 4 : 0} px={[2, 2, 8]} height={visible ? '800px' : 0}>
      <SubText>Welcome to VITAL Card!</SubText>
      <Text mb={4}>
        <span>
          Your VITAL Card account is issued by Goldman Sachs Bank USA, Salt Lake City branch
          ("Bank," "we," "us," or "our") and this is a legal agreement between you and us. By using
          your VITAL Card account or adding your card to Apple Wallet, you are agreeing to be bound
          by this "Agreement," which includes this VITAL Card customer agreement, together with your
          rates information. Please read it carefully, and keep a copy for your records. You can
          view, print, save and email current versions of the agreement at any time or you can
          request this agreement by contacting us.
        </span>
      </Text>
      <SubText>CONTACTING US</SubText>
      <Text mb={8}>
        <span>
          Except as explicitly set forth in this agreement, you can contact us with questions or
          other matters about your account by: If you attempt to contact us by other means, we may
          not receive your message and may not be able to respond in a timely manner, or at all.
        </span>
      </Text>
      <SubText>CHANGES TO THIS AGREEMENT</SubText>
      <Text mb={4}>
        <span>
          Subject to applicable law, we may change any term of this agreement, or add new
          provisions, at any time in our sole discretion. If we are required by law to provide you
          with notice of any changes to this agreement, we will do so in accordance with the
          "Electronic Communications agreement" we have already provided to you. Subject to
          applicable law, your continued access to or use of your account following such notice
          shall be deemed to be your acceptance of such modified version of this agreement. If you
          do not agree to this agreement or any revised version of this agreement, we may require
          you to close your account. When your account is closed, (i) in cases where you have a
          right to reject a change pursuant to applicable law, we will not apply that change to your
          account; and (ii) in all other cases, the revised version of this agreement will apply
          while you repay your outstanding balance.
        </span>
      </Text>
      <Text mb={6}>
        <span>
          THIS AGREEMENT REQUIRES CLAIMS TO BE ARBITRATED AND FORBIDS CLASS ACTIONS UNLESS YOU (1)
          ARE SUBJECT TO THE PROTECTIONS OF THE MILITARY LENDING ACT OR (2) EXERCISE YOUR RIGHT TO
          REJECT ARBITRATION AS PROVIDED IN THE ARBITRATION PROVISION, WHICH IS SET FORTH AT THE END
          OF THIS AGREEMENT.
        </span>
      </Text>
    </ScrollBox>
  )
}

export default InformationAndTermsScrollBox
