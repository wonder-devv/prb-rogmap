import {
  BrowserRouter as Router,
  Redirect,
  Route as ReactRouterRoute,
  RouteProps,
  Switch,
  useLocation,
} from 'react-router-dom'
import React, { lazy, Suspense, useEffect, useContext, useState } from 'react'

import restrictedCountries from '../constants/restrictedCountries'
import { AuthContext } from '../contexts/AuthContext'

import Apply from '../components/pages/Apply'
import OutOfBoundsModal from '../components/pages/OutOfBoundsModal'
import PrivacyPolicy from '../components/pages/PrivacyPolicy'
import SignIn from '../components/pages/SignIn'
import TermsOfService from '../components/pages/TermsOfService'
import WithHeaderAndFooter from '../components/templates/WithHeaderAndFooter'
import Dashboard from '../components/pages/Dashboard'
import CustomCode from '../components/pages/CustomCode'
import { encryptStorage } from './storage'
import SetPassword from '../components/pages/SetPassword'
import GetNewPassword from '../components/pages/GetNewPassword'
import Analytics from '../components/pages/Analytics'
import { ApplicationProvider } from '../contexts/ApplicationContext'
import { getUrlSearchParams } from './helpers'
import { LinkedInCallback } from 'react-linkedin-login-oauth2'
import { ContentfulClient, ContentfulProvider } from 'react-contentful'

const About = lazy(() => import('../components/pages/About'))
const LandingPage = lazy(() => import('../components/pages/Homepage'))
const BlogsList = lazy(() => import('../components/pages/BlogsList'))
const BlogPage = lazy(() => import('../components/pages/BlogPage'))
const CookiePolicy = lazy(() => import('../components/pages/CookiePolicy'))
const NeedTime = lazy(() => import('../components/pages/NeedTime'))
const NotInterested = lazy(() => import('../components/pages/NotInterested'))
const CashForever = lazy(() => import('../components/pages/CashForever'))

const contentfulClient = new (ContentfulClient as any)({
  accessToken: process.env.REACT_APP_CONTENTFUL_CDAPI_TOKEN,
  space: process.env.REACT_APP_CONTENTFUL_SPACE_ID,
})

interface IRouteProps extends RouteProps {
  isAuthenticatedRoute?: boolean
}

export type Path = Record<string, string>

export const paths: Record<string, Path> = {
  about: {
    path: '/about',
    title: 'About',
  },
  apply: {
    path: '/apply',
    title: 'Apply',
  },
  customCode: {
    path: '/customize-code',
    title: 'Customize Code',
  },
  dashboard: {
    path: '/dashboard',
    title: 'Dashboard',
  },
  landing: {
    path: '/',
    title: 'Home',
  },
  privacy: {
    path: '/privacy',
    title: 'Privacy Policy',
  },
  terms: {
    path: '/terms-of-service',
    title: 'Terms of Service',
  },
  plaidRedirect: {
    path: '/plaid-redirect',
    title: 'Plaid Redirect',
  },
  socialShare: {
    path: '/social-share',
    title: 'Social Share',
  },
  setPassword: {
    path: '/set-password',
    title: 'Set Password',
  },
  getNewPassword: {
    path: '/get-new-password',
    title: 'Get New Password',
  },
  analytics: {
    path: '/analytics',
    title: 'Analytics',
  },
  signIn: {
    path: '/sign-in',
  },
  blogs: {
    path: '/blogs',
    title: 'Blogs',
  },
  blog: {
    path: '/blogs/:slug*',
  },
  cookiePolicy: {
    path: '/cookie-policy',
    name: 'CookiePolicy',
  },
  needMore: {
    path: '/email-response/need-more-time',
    name: 'NeedMoreTime',
  },
  notInterested: {
    path: '/email-response/not-interested',
    name: 'NeedMoreTime',
  },
  cashForever: {
    path: '/cash-forever',
    title: 'Cash Forever',
  },
}
const usePrevious = (value: any) => {
  const ref = React.useRef<Location>()
  React.useEffect(() => {
    ref.current = value
  })

  return ref.current
}
const AppContent: React.FC<any> = ({ isOutOfBounds, setApplyCount }) => {
  const location = useLocation()
  const prevLocation = usePrevious(location)

  React.useEffect(() => {
    if (
      !!prevLocation?.pathname &&
      location.pathname !== prevLocation?.pathname &&
      prevLocation.pathname !== '/plaid-redirect' &&
      location.pathname === '/apply'
    ) {
      setApplyCount((st: number) => st + 1)
    }
  }, [location])

  const Route = ({ component, isAuthenticatedRoute, ...props }: IRouteProps) => {
    const { isAuthenticated } = useContext(AuthContext)

    return isOutOfBounds ? (
      <ReactRouterRoute render={(props) => <LandingPage {...props} isOutOfBounds />} />
    ) : isAuthenticatedRoute ? (
      isAuthenticated ? (
        <ReactRouterRoute {...props} component={component} />
      ) : (
        <Redirect
          to={{
            pathname: '/sign-in',
          }}
        />
      )
    ) : (
      <ReactRouterRoute {...props} component={component} />
    )
  }

  return (
    <Switch>
      <Route path={paths.notInterested.path} component={NotInterested} />
      <Route path={paths.needMore.path} component={NeedTime} />
      <Route path={paths.cashForever.path} component={CashForever} />
      <WithHeaderAndFooter>
        <Switch>
          <Route path={paths.about.path} component={About} />
          <Route path={paths.apply.path} component={Apply} />
          <Route
            path={paths.plaidRedirect.path}
            render={(props) => (
              <Redirect
                {...props}
                to={{
                  pathname: '/apply',
                  state: {
                    token: encryptStorage.getItem('link_token'),
                    applicationFormFields: encryptStorage.getItem('application_form_values'),
                    receivedRedirectUri: window.location.href,
                  },
                }}
              />
            )}
          />
          <Route
            path={paths.socialShare.path}
            render={(props) => {
              const redirectData = getUrlSearchParams(window.location.search)
              redirectData.type = !!redirectData.code
                ? 'linkedin'
                : !!redirectData.oauth_verifier
                ? 'twitter'
                : 'facebook'
              return redirectData.type === 'linkedin' ? (
                <LinkedInCallback />
              ) : (
                <Redirect
                  {...props}
                  to={{
                    pathname: '/dashboard',
                    state: { redirectData },
                  }}
                />
              )
            }}
          />
          <Route path={paths.privacy.path} component={PrivacyPolicy} />
          <Route path={paths.terms.path} component={TermsOfService} />
          <Route path="/out-of-bounds" component={OutOfBoundsModal} />
          <Route path={paths.signIn.path} component={SignIn} />
          <Route path={paths.dashboard.path} component={Dashboard} isAuthenticatedRoute />
          <Route path={paths.cookiePolicy.path} component={CookiePolicy} />
          <Route path={paths.customCode.path} component={CustomCode} isAuthenticatedRoute />
          <Route path={paths.setPassword.path} component={SetPassword} isAuthenticatedRoute />
          <Route path={paths.getNewPassword.path} component={GetNewPassword} />
          <Route path={paths.analytics.path} component={Analytics} isAuthenticatedRoute />
          <Route path={paths.blogs.path} exact component={BlogsList} />
          <Route path={paths.blog.path} component={BlogPage} />
          <Route path={paths.landing.path} render={(props) => <LandingPage {...props} />} />
        </Switch>
      </WithHeaderAndFooter>
    </Switch>
  )
}

export const Routes: React.FC = () => {
  const [isOutOfBounds, setIsOutOfBounds] = useState(false)
  const [applyCount, setApplyCount] = useState(0)

  useEffect(() => {
    const userInfo = window?.UserInfo ?? {}
    userInfo &&
      userInfo.getInfo(
        (data) => {
          data.country.name &&
            restrictedCountries.includes(data.country.name) &&
            setIsOutOfBounds(true)
        },
        (err) => console.log(err),
      )
  }, [])

  return (
    <Router>
      <Suspense fallback={<div />}>
        <ContentfulProvider client={contentfulClient}>
          <ApplicationProvider key={'application-' + applyCount}>
            <AppContent isOutOfBounds={isOutOfBounds} setApplyCount={setApplyCount} />
          </ApplicationProvider>
        </ContentfulProvider>
      </Suspense>
    </Router>
  )
}
