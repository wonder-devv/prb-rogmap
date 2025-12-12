import React from 'react'
import CookieConsent from 'react-cookie-consent'
import { Flex, Text, Image } from '../elements'
import Link from '../atoms/Link'
import { useTheme } from '../../hooks/useTheme'
import { CookieImage } from '../../images'
import { paths } from '../../utils/Routes'
import useCheckMobileScreen from '../../hooks/useCheckMobileScreen'

const CookieConsentPopUp: React.FC<{ handleAcceptCookie: () => void }> = ({
  handleAcceptCookie,
}) => {
  const { fonts } = useTheme()

  return (
    <CookieConsent
      onAccept={handleAcceptCookie}
      buttonWrapperClasses="button-wrapper"
      location="bottom"
      contentStyle={{
        flex: `unset unset unset`,
        flexGrow: '1',
        display: 'flex',
        justifyContent: useCheckMobileScreen(960) ? 'center' : 'end',
        margin: '15px',
        alignSelf: 'center',
      }}
      buttonStyle={{
        background: `linear-gradient(180deg, #6A6A6A 0%, #383838 100%), #C4C4C4`,
        boxShadow: `0px 11px 14px 10px rgba(0, 0, 0, 0.1)`,
        borderRadius: `8px`,
        color: `#FFFFFF`,
        fontFamily: `Arial`,
        fontSize: '14px',
        lineHeight: '16px',
        border: `1px solid #2F333B`,
        padding: `10px 45px`,
        alignSelf: 'center',
        margin: '15px',
      }}
    >
      <Flex flexDirection={['column', 'column', 'column', 'row', 'row']} sx={{ gap: '16px' }}>
        <Image height="24px" src={CookieImage} alignSelf="center" />
        <Text fontFamily={fonts.secondary_book} fontWeight={400} fontSize={1} alignSelf="center">
          VITAL uses cookies to enhance your online experience. By using this website you agree to
          our{' '}
          <Link
            sx={{ textDecoration: 'underline' }}
            fontSize="12px"
            fontFamily="Arial"
            button={false}
            path={paths.cookiePolicy}
          >
            cookie policy.
          </Link>
        </Text>
      </Flex>
    </CookieConsent>
  )
}

export default CookieConsentPopUp
