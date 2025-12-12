import { css } from '@emotion/react'

export const Spinners = css`
  @keyframes spinner-animate {
    0% {
      transform: rotate(0deg);
      -webkit-transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
      -webkit-transform: rotate(360deg);
    }
  }
  @-webkit-keyframes spinner-animate {
    0% {
      transform: rotate(0deg);
      -webkit-transform: rotate(0deg);
    }
    100% {
      transform: rotate(360deg);
      -webkit-transform: rotate(360deg);
    }
  }

  @keyframes rotate {
    100% {
      transform: rotate(360deg);
      -webkit-transform: rotate(360deg);
    }
  }
  @-webkit-keyframes rotate {
    100% {
      transform: rotate(360deg);
      -webkit-transform: rotate(360deg);
    }
  }

  @keyframes dash {
    0% {
      stroke-dasharray: 1, 150;
      stroke-dashoffset: 0;
    }
    50% {
      stroke-dasharray: 90, 150;
      stroke-dashoffset: -35;
    }
    100% {
      stroke-dasharray: 90, 150;
      stroke-dashoffset: -124;
    }
  }

  @-webkit-keyframes dash {
    0% {
      stroke-dasharray: 1, 150;
      stroke-dashoffset: 0;
    }
    50% {
      stroke-dasharray: 90, 150;
      stroke-dashoffset: -35;
    }
    100% {
      stroke-dasharray: 90, 150;
      stroke-dashoffset: -124;
    }
  }

  .vital-spinner {
    animation: spinner-animate 1.3s linear infinite;
    -webkit-animation: spinner-animate 1.3s linear infinite;
    -moz-animation: spinner-animate 1.3s linear infinite;
  }

  .vital-spinner-ease {
    animation: rotate 2s linear infinite;
    -webkit-animation: rotate 2s linear infinite;

    & .path {
      stroke-linecap: round;
      animation: dash 1.5s ease-in-out infinite;
      -webkit-animation: dash 1.5s ease-in-out infinite;
    }
  }
`
