import { render } from '@testing-library/react'
import React from 'react'

import BoxContainer from '../../../components/atoms/BoxContainer'

describe('<BoxContainer />', () => {
  it('renders the BoxContainer', () => {
    const { getByText } = render(<BoxContainer className="test-class">Test Text</BoxContainer>)

    expect(getByText('Test Text')).toHaveClass('test-class')
  })
})
