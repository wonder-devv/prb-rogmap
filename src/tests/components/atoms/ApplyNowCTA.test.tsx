import { render } from '@testing-library/react'
import React from 'react'

import ApplyNowCTA from '../../../components/atoms/ApplyNowCTA'

describe('<ApplyNowCTA />', () => {
  it('renders the ApplyNowCTA', () => {
    const { getByText, container } = render(
      <ApplyNowCTA />
    )

    expect(container.querySelector('div')).toBeDefined()
    expect(getByText('Apply now').tagName.toLowerCase()).toEqual('button')
  })
})
