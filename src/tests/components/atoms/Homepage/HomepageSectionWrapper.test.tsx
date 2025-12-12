import { render } from '@testing-library/react'
import React from 'react'

import HomepageSectionWrapper from '../../../../components/atoms/Homepage/HomepageSectionWrapper'

describe('<HomepageSectionWrapper />', () => {
  it('renders the HomepageSectionWrapper', () => {
    const { container } = render(<HomepageSectionWrapper className="test-class" />)

    expect(container.querySelector('div')).toHaveClass('test-class')
  })
})
