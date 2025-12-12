import Modal from 'react-modal'
import Raven from 'raven-js'
import ReactDOM from 'react-dom'
import smoothScroll from 'smoothscroll-polyfill'

import { isIframe, socialMediaRedirect, socialMediaReferral } from './utils/helpers'
import reportWebVitals from './reportWebVitals'

import 'semantic-ui-css/semantic.min.css'
import './index.css'
import App from './App'

Modal.setAppElement('#root')

interface UserInfoPayload {
  country: Record<string, string>
}

interface UserInfo {
  getInfo: (onSuccess: (data: UserInfoPayload) => void, onError: (error: string) => void) => void
}

declare global {
  interface Window {
    UserInfo: UserInfo
  }
}

if (!isIframe()) {
  if (process.env.REACT_APP_SENTRY_API_KEY) {
    Raven.config(process.env.REACT_APP_SENTRY_API_KEY, {
      environment: process.env.REACT_APP_NODE_ENV,
      ignoreErrors: [/ResizeObserver loop limit exceeded/, /init not called with valid version/],
    }).install()
  }

  if (socialMediaReferral()) {
    socialMediaRedirect()
  } else {
    smoothScroll.polyfill()

    Raven.context(function () {
      ReactDOM.render(<App />, document.getElementById('root'))
    })
  }
}

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals()
