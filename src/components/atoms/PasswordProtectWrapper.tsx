import React from 'react'
import Protect from 'react-app-protect'
import 'react-app-protect/dist/index.css'

import { sha512 } from 'js-sha512'

const { REACT_APP_PROTECTED_PASSCODE } = process.env

const PasswordProtectWrapper: React.FC<{
  children: React.ReactElement
}> = ({ children }: { children: React.ReactElement }) => {
  return !!REACT_APP_PROTECTED_PASSCODE ? (
    <Protect sha512={sha512(REACT_APP_PROTECTED_PASSCODE)}>{children}</Protect>
  ) : (
    children
  )
}

export default PasswordProtectWrapper
