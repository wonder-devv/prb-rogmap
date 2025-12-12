import baseStyled from '@emotion/styled'
import { createBreakpoints } from '@chakra-ui/theme-tools'

interface IBreakpoints {
  xs: string
  sm: string
  md: string
  lg: string
  xl: string
  xxl: string
  [key: string]: string
}

const Xxs = '500px'
const Xs = '640px'
const Sm = '800px'
const Md = '960px'
const Lg = '1080px'
const Xl = '1280px'
const Xxl = '1440px'

const breakpoints: IBreakpoints = {
  xxs: Xxs,
  xs: Xs,
  sm: Sm,
  md: Md,
  lg: Lg,
  xl: Xl,
  xxl: Xxl,
}

export const Theme = {
  breakpoints: createBreakpoints(breakpoints),
  colors: {
    fontPrimary: '#646363',
    fontSecondary: '#676A70',
    fontTertiary: '#919191',
    babyBlue: '#36D4FB',
    seaBlue: '#00A4CD',
    darkBlue: '#5956F6',
    darkGrey: '#2F333B',
    grey: '#FCFCFC',
    lightGrey: '#F6F6F6',
    mediumGrey: '#E9E9E9',
    offWhite: '#FBFBFB',
    black: '#434242',
    pink: '#FD7A8C',
    linkBlue: '#007AFF',
    header: '#4B4B4B',
    fieldBorder: '#F0F0F0',
    field: '#000',
    navigation: '#8B8B8B',
    footerBackground: '#EEEEEE',
    purple: '#0D0536',
    mediumPurple: '#2E186B',
    lightPurple: '#7294D9',
  },
  //         0  1   2   3   4   5   6    7   8    9    10   11  12    13  14   15
  // space: [0, 16, 24, 32, 48, 64, 80, 96, 112, 128, 144, 160, 192, 208, 240, 272],
  space: [
    '0px',
    '8px',
    '16px',
    '24px',
    '32px',
    '40px',
    '48px',
    '56px',
    '64px',
    '72px',
    '80px',
    '88px',
    '96px',
    '104px',
    '112px',
    '120px',
    '128px',
    '136px',
    '144px',
    '152px',
    '160px',
    '168px',
    '176px',
    '184px',
    '192px',
    '200px',
    '208px',
    '216px',
    '224px',
    '232px',
    '240px',
    '248px',
    '256px',
    '264px',
    '272px',
  ],
  // 0: 0, 1: 8, 2: 16, 3: 24, 4: 32, 5: 40, 6: 48, 7: 56, 8: 64, 9: 72, 10: 80, 11: 88, 12: 96, 13: 104, 14: 112, 15: 120, 16: 128, 17: 136, 18: 144, 19: 152, 20: 160, 21: 168, 22: 176, 23: 184, 24: 192, 25: 200, 26: 208, 27: 216, 28: 224, 29: 232, 30: 240, 31: 248, 32: 256, 33: 264, 34: 272,
  fonts: {
    primary: 'DicSans-Regular, sans-serif',
    primary_medium: 'DicSans-Medium, DicSans-Regular, sans-serif',
    secondary: 'FuturaPT-Light, sans-serif',
    secondary_book: 'FuturaPT-Book, FuturaPT-Light, sans-serif',
    tertiary: 'abel, sans-serif',
    emailLanding: 'Arial, sans-serif',
  },
  fontSizes: ['14px', '18px', '20px', '24px', '26px', '30px', '36px', '40px', '60px'],
  buttons: {},
  transitions: {
    fast: '0.2s ease-in-out',
    slow: '0.6s ease-in-out',
  },
}

export const MediaQueries = Object.keys(breakpoints).reduce(
  (acc, breakKey) => {
    return {
      ...acc,
      [breakKey]: `@media (min-width: ${breakpoints[breakKey]})`,
    }
  },

  {} as IBreakpoints,
)

export const MediaQueriesMax = Object.keys(breakpoints).reduce(
  (acc, breakKey) => {
    return {
      ...acc,
      [breakKey]: `@media (max-width: ${breakpoints[breakKey]})`,
    }
  },

  {} as IBreakpoints,
)

export type Themetype = typeof Theme
export type ThemeColors = keyof typeof Theme.colors
export const colors = Theme.colors
export const space = Theme.space
export const styled = baseStyled
