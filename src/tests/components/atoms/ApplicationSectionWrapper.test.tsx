import { render } from '@testing-library/react'
import React from 'react'

import ApplicationSectionWrapper from '../../../components/atoms/ApplicationSectionWrapper'

describe('<ApplicationSectionWrapper />', () => {
  it('renders the ApplicationSectionWrapper', () => {
    const { container } = render(
      <ApplicationSectionWrapper>
        <span>ApplicationSectionWrapper</span>
      </ApplicationSectionWrapper>
    )

    expect(container.querySelector('div')).toBeDefined()
  })
})
