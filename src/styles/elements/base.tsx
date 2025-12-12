import { css } from '@emotion/react'

import { MediaQueries as Mq } from '../../styles/settings/theme'
import { Theme } from '../settings/theme'

export const Base = css`
  html {
    scroll-behavior: smooth;
  }

  body {
    overflow-x: hidden;
  }

  #root {
    min-height: 100%;
    height: 1px;
  }

  body {
    position: relative;
    font-family: ${Theme.fonts.primary};
    font-weight: 300;
    color: ${Theme.colors.fontPrimary};
    margin: 0;
    line-height: normal;
  }

  h1 {
    font-size: ${Theme.fontSizes[8]};
    font-weight: 600;
    margin: 0;
  }

  h2 {
    font-size: ${Theme.fontSizes[7]};
    font-weight: 400;
    margin: 0;
  }

  h3 {
    font-size: ${Theme.fontSizes[4]};
    font-weight: 300;
    margin: 0;
    ${Mq.md} {
      font-size: ${Theme.fontSizes[6]};
    }
  }

  h4,
  h5 {
    font-size: ${Theme.fontSizes[4]};
    font-weight: 200;
    margin: 0;
    ${Mq.md} {
      font-size: ${Theme.fontSizes[5]};
    }
  }

  h5 {
    color: black;
  }

  h6 {
    font-size: ${Theme.fontSizes[0]};
    font-weight: 200;
    margin: 0;
    text-transform: none;

    ${Mq.md} {
      font-size: ${Theme.fontSizes[1]};
    }
  }

  p,
  span {
    font-size: ${Theme.fontSizes[2]};
    font-family: ${Theme.fonts.secondary_book};
    color: ${Theme.colors.fontSecondary};
    font-weight: 300;
  }

  p {
    line-height: ${Theme.fontSizes[6]};
  }

  span {
    color: ${Theme.colors.fontTertiary};
  }

  small {
    font-size: ${Theme.fontSizes[1]};
    font-family: ${Theme.fonts.secondary};
    color: ${Theme.colors.fontSecondary};
    font-weight: 400;
    margin: 0;
  }

  input {
    -webkit-appearance: none;
    -moz-appearance: none;
    appearance: none;
    font-size: ${Theme.fontSizes[2]};
    font-family: ${Theme.fonts.secondary};
    background: ${Theme.colors.grey};
    color: ${Theme.colors.field};
    border: none;
    border-radius: 14px;
    font-weight: 300;
    width: 100%;
    padding-left: ${Theme.space[3]};
    /* margin: 1px; */

    &:focus {
      outline: none;
    }
    &::placeholder {
      /* Chrome, Firefox, Opera, Safari 10.1+ */
      color: ${Theme.colors.fontPrimary};
      opacity: 1; /* Firefox */
    }

    &:-ms-input-placeholder {
      /* Internet Explorer 10-11 */
      color: ${Theme.colors.fontPrimary};
    }

    &::-ms-input-placeholder {
      /* Microsoft Edge */
      color: ${Theme.colors.fontPrimary};
    }
  }

  .__react_component_tooltip {
    box-shadow: 0px 5px 9px 0px rgb(47 51 59 / 30%);
    border: 1px solid ${Theme.colors.black};
    opacity: 1 !important;
    width: max-content;
    text-align: start;
    font-family: ${Theme.fonts.primary};
  }

  a {
    color: inherit;
    text-decoration: underline;
  }

  a:focus {
    outline: none;
  }

  input[type='date' i] {
    font-family: ${Theme.fonts.primary};
  }

  input[type='date'] {
    position: relative;
  }

  input[type='password'] {
    color: #c4c4c4;
  }

  .__react_component_tooltip {
    max-width: 325px;
  }

  @keyframes upFloat {
    0% {
      transform: translateY(0);
    }
    65% {
      transform: translateY(-20px);
    }
    100% {
      transform: translateY(0);
    }
  }

  @keyframes upSlowFloat {
    0% {
      transform: translateY(0px);
    }
    65% {
      transform: translateY(-10px);
    }
    100% {
      transform: translateY(0px);
    }
  }

  @keyframes rightFloat {
    0% {
      transform: translate(0px, 0px);
    }
    65% {
      transform: translate(20px, -20px);
    }
    100% {
      transform: translate(0px, 0px);
    }
  }

  @keyframes leftUpFloat {
    0% {
      transform: translate(0px, 0px);
    }
    65% {
      transform: translate(-20px, -20px);
    }
    100% {
      transform: translate(0px, 0px);
    }
  }

  .carousel .slide {
    text-align: left !important;
  }

  * {
    -webkit-tap-highlight-color: transparent !important;
  }

  // TODO: REMOVE AFTER BETA

  .PrivateTabIndicator-colorSecondary-3 {
    background-color: #36d4fb !important;
  }

  .MuiTabs-flexContainer {
    justify-content: space-evenly;
    height: 100%;
  }

  .MuiTab-wrapper {
    color: #b8b8b8;
    font-family: ${Theme.fonts.primary};
    font-weight: normal;
    font-size: 16px !important;

    ${Mq.md} {
      font-size: 28px !important;
    }
  }

  .MuiTab-textColorInherit {
    opacity: 1 !important;
    text-transform: none !important;
  }

  .Mui-selected > span {
    color: white;
  }

  .MuiTabs-indicator {
    background-color: #36d4fb !important;
    border-radius: 8px !important;
    height: 4px !important;
  }

  .react-swipeable-view-container {
    overflow: hidden!;
  }

  .MuiTab-wrapper {
    width: 80px !important;
    ${Mq.md} {
      width: 100% !important;
    }
  }

  .react-swipeable-view-container > div[aria-hidden='false'] {
    height: 100%;
  }

  .react-swipeable-view-container > div[aria-hidden='true'] {
    height: 0;
  }

  .overflow-x-initial {
    overflow-x: initial !important;
  }

  .CookieConsent > .button-wrapper {
    display: flex;
    flex-grow: 1;
    justify-content: start;
  }
  @media screen and (max-width: 960px) {
    .CookieConsent > .button-wrapper {
      justify-content: center;
    }
  }
`
