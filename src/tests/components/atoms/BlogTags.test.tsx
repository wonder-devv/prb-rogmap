import { render } from '@testing-library/react'
import React from 'react'

import BlogTags from '../../../components/atoms/BlogTags'

describe('<BlogTags />', () => {
  it('renders the BlogTags', () => {
    const { container } = render(<BlogTags className="test-class">{['div', 'span']}</BlogTags>)

    expect(container.querySelector('.tags')).toBeDefined()
    expect(container.querySelectorAll('.chakra-link')).toHaveLength(2)
    expect(container.querySelectorAll('.test-class')).toHaveLength(2)
  })
})
