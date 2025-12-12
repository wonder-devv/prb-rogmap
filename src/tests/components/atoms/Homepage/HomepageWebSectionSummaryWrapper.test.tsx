import { render } from '@testing-library/react'
import React from 'react'

import HomepageWebSectionSummaryWrapper from '../../../../components/atoms/Homepage/HomepageWebSectionSummaryWrapper'

describe('<HomepageWebSectionSummaryWrapper />', () => {
  it('renders the HomepageWebSectionSummaryWrapper', () => {
    const { container } = render(
      <HomepageWebSectionSummaryWrapper
        maxWidth={['auto']}
        verticalPosition={100}
        horizontalPosition={100}
        className="test-class"
      />
    )

    expect(container.querySelector('div')).toHaveClass('test-class')
  })
})
