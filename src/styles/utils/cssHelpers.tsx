import { css } from '@emotion/react'

export const handleFloatEffect = css`
  animation: float 10s ease-in-out infinite;
  @keyframes float {
    0% {
      transform: translatey(0px);
    }
    50% {
      transform: translatey(-30px);
    }
    100% {
      transform: translatey(0px);
    }
  }
`
