import { css } from '@emotion/react'

import { Base } from './elements/base'
import { Spinners } from './elements/spinners'
import { fonts } from './settings/fonts'

export const GlobalStyles = css`
  ${fonts};
  ${Base};
  ${Spinners};
`
