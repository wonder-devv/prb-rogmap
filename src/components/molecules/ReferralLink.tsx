import { CopyToClipboard } from 'react-copy-to-clipboard'
import { Popup } from 'semantic-ui-react'
import React, { useContext, useState } from 'react'

import { CurrentUserContext } from '../../contexts/CurrentUserContext'
import { Text } from '../elements'
import { useTheme } from '../../hooks/useTheme'

// TODO: REMOVE AFTER BETA

const ReferralLink: React.FC = () => {
  const { vitalStats } = useContext(CurrentUserContext)
  const { colors, fonts, fontSizes } = useTheme()
  const [isOpen, setIsOpen] = useState(false)

  const code = vitalStats?.customCode ?? vitalStats?.primaryCode ?? ''
  const link = `https://www.vitalcard.com/u/${code}`

  const openConfirmation = () => {
    setIsOpen(true)
    setTimeout(() => {
      setIsOpen(false)
    }, 1000)
  }
  return (
    <Popup
      content="COPIED"
      on="click"
      hideOnScroll
      position="bottom center"
      open={isOpen}
      onClose={() => setIsOpen(false)}
      trigger={
        <CopyToClipboard text={link} onCopy={openConfirmation}>
          <Text
            color={colors.babyBlue}
            fontFamily={fonts.secondary}
            fontSize={fontSizes[2]}
            style={{ cursor: 'pointer' }}
            lineHeight="2"
          >
            {link}
          </Text>
        </CopyToClipboard>
      }
    />
  )
}

export default ReferralLink
