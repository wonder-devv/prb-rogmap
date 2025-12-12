import { render } from '@testing-library/react'
import React from 'react'

import { HomepageHeroMobile } from '../../../images'

import BlogImage from '../../../components/atoms/BlogImage'

describe('<BlogImage />', () => {
  it('renders the BlogImage', () => {
    const { container } = render(
      <BlogImage
        url={HomepageHeroMobile}
        description="Test description"
      />,
    )

    expect(container.querySelector('div')).toBeDefined()
    expect(container.querySelector('img')).toHaveAttribute('src', HomepageHeroMobile)
  })
})
