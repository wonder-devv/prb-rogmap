import React from 'react'

import { IconComponent } from '../icons'

interface IconProps {
  color?: string
  icon?: IconComponent
  height?: number
  width?: number
  ignoreWrapper?: boolean
  wrapperStyle?: React.CSSProperties
}

function Icon({
  color = 'white',
  icon = () => null,
  height,
  width,
  ignoreWrapper = false, //Added this prop because the vital spinner icons weren't working with the outter svg element for some reason
  wrapperStyle = {},
}: IconProps): JSX.Element {
  const Component = icon

  return (
    <Component
      color={color}
      height={height}
      width={width}
      ignoreWrapper={ignoreWrapper}
      wrapperStyle={wrapperStyle}
    />
  )
}

export default Icon
