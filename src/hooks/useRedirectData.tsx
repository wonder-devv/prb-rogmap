import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { encryptStorage } from '../utils/storage'

export interface IRedirectData {
  token?: string
  receivedRedirectUri?: string
  storedFormData?: any
}

//The useRedirectData hook is for handling the form data stored in local storage when using Plaid OAuth.
//Since it redirects you away from the site, the form data is lost and needs to persist when the user returns
export const useRedirectData = () => {
  const [redirectData, setRedirectData] = useState<IRedirectData>({})

  const location = useLocation<IRedirectData>()
  let { token, receivedRedirectUri } = location?.state ?? {}

  let storedFormData

  if (!!token && !!receivedRedirectUri && !redirectData.token) {
    storedFormData = encryptStorage.getItem('application_form_values')
    setRedirectData({ token, receivedRedirectUri, storedFormData })
  }

  const resetRedirectData = () => {
    setRedirectData({})
  }

  return {
    redirectData,
    resetRedirectData,
  }
}
