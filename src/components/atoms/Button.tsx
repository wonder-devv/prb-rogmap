import { Button } from '../elements'
import { MediaQueries as Mq, styled, Theme } from '../../styles/settings/theme'

import { ButtonNoiseHover, ButtonNoisePressed } from '../../images'
import { ButtonProps } from '@chakra-ui/react'

interface IButtonProps extends ButtonProps {
  fontSizeOverride?: string
  noRipple?: boolean
}

export default styled(Button, {
  shouldForwardProp: (prop) => !['fontSizeOverride'].includes(prop as string),
})<IButtonProps>`
  cursor: pointer;
  position: relative;
  font-family: Arial;
  transition: ${Theme.transitions.fast};
  color: ${(props) => props.color ?? 'white'};
  outline: none;
  width: ${(props) => props.width ?? '256'}px;
  height: ${(props) => props.height ?? '54'}px;
  background: ${(props) =>
    props.variant === 'secondary'
      ? 'linear-gradient(180deg, #D3D3D3 0%, #A8A8A8 3.4%, #A9A9A9 68.97%, #A4A4A4 100%), #A9A9A9'
      : 'linear-gradient(180deg, #adadad 0%, #575757 3.46%, #333333 100%), #c4c4c4'};
  box-shadow: ${(props) =>
    props.variant === 'secondary'
      ? '0px 8px 20px rgba(0, 0, 0, 0.1)'
      : '0px 11px 14px rgba(0, 0, 0, 0.1)'};
  border-radius: 8px !important;
  white-space: nowrap;
  -webkit-text-stroke-width: 0.15px;
  -webkit-text-stroke-color: ${(props) => (props.variant === 'secondary' ? '#2f333b' : '#919191')};
  font-size: ${(props) => props.fontSizeOverride ?? '20px'};
  padding: 8px 16px;
  // ${Mq.sm} {
  //   font-size: ${(props) => props.fontSizeOverride ?? '25px'};
  // }

  ${(props) =>
    !!props?.noRipple
      ? ``
      : `
  &:after {
    content: '';
    position: absolute;
    width: 100%;
    height: 100%;
    left: 0;
    top: 3px;
    background: black;
    z-index: -1;
    border-radius: 8px;
  }
  `}
  &:disabled {
    background: linear-gradient(180deg, #d3d3d3 0%, #a8a8a8 3.4%, #a9a9a9 68.97%, #a4a4a4 100%),
      #a9a9a9;
    box-shadow: ${(props) =>
      props.variant === 'secondary'
        ? '0px 8px 20px rgba(0, 0, 0, 0.1)'
        : '0px 11px 14px rgba(0, 0, 0, 0.1)'};
    -webkit-text-stroke-color: #919191;
    cursor: not-allowed;

    &:before {
      border-bottom: 2px solid #858585;
    }

    &:after {
      background: #858585;
    }
  }
  ${(props) =>
    !!props?.noRipple
      ? ``
      : `
  &:hover {
    &:after {
      background-image: url(${ButtonNoiseHover});
    }
  }

  &:active {
    &:after {
      background-image: url(${ButtonNoisePressed});
    }
  }
  `}
`
