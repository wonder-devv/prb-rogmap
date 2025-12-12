import { render } from '@testing-library/react'
import React from 'react'

import ContentContainer from '../../../components/atoms/ContentContainer'

describe('<ContentContainer />', () => {
  it('renders the ContentContainer', () => {
    const { getByText } = render(<ContentContainer>Render Content Container</ContentContainer>);

    expect(getByText('Render Content Container')).toBeTruthy();
  })
})
