import React from 'react'

import { styled } from '../../styles/settings'
import icons from '../icons'

import { Button } from '../elements'
import Icon from './Icon'

const Wrapper = styled(Button)`
  border: none;
  background: white;
  border-radius: 100% !important;
  padding: 0 !important;
  width: 40px;
  height: 40px;
  outline: none;
  cursor: pointer;
  display: flex !important;
  align-items: center;
  justify-content: center;
`

interface ISocialIconProps {
  icon: string
  url: string
}

const SocialIcon: React.FC<ISocialIconProps> = ({ icon, url }) => {
  return (
    <Wrapper>
      <Icon icon={icons[icon]} height={16} width={16} />
    </Wrapper>
  )
}

export default SocialIcon
