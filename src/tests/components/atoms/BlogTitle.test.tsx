import { render } from '@testing-library/react'
import React from 'react'

import BlogTitle from '../../../components/atoms/BlogTitle'

describe('<BlogTitle />', () => {
  it('renders the BlogTitle', () => {
    const { container } = render(<BlogTitle className="test-class">Test Text</BlogTitle>)

    expect(container.querySelector('.test-class')?.textContent).toEqual('Test Text')
  })
})
