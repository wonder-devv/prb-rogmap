import { styled, Theme } from '../../styles/settings'

const ImageCenter = styled.img`
  margin-left: auto;
  margin-right: auto;
  width: ${(props) => props.width ?? '100%'};
  height: ${(props) => props.height ?? '100%'};
  transition: ${Theme.transitions.slow};
`

export default ImageCenter
