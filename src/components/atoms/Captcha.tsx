import React from 'react'
import ReCAPTCHA from 'react-google-recaptcha'

const { REACT_APP_RECAPTCHA_SITE_KEY: siteKey } = process.env
interface ICaptchaProps {
  handleChange: Function
}

const Captcha: React.FC<ICaptchaProps> = ({ handleChange }) => {
  return (
    <ReCAPTCHA
      sitekey={`${siteKey}`}
      onChange={() => handleChange(true)}
      onExpired={() => handleChange(false)}
    />
  )
}

export default Captcha
