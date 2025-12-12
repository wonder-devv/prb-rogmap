import * as ReactGA from 'react-ga'
import { Cookies, getCookieConsentValue } from 'react-cookie-consent'

const gaConfig = {
  trackingId: process.env.REACT_APP_GOOGLE_GA_ID || '',
}

export const initGA = () => {
  if (getCookieConsentValue()) {
    return ReactGA.initialize([gaConfig])
  }
}

export const destroyGA = () => {
  Cookies.remove('_ga')
  Cookies.remove('_gat')
  Cookies.remove('_gid')
}
