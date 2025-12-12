import { render } from '@testing-library/react'
import React from 'react'

import FormFieldWrapper from '../../../components/atoms/FormFieldWrapper'

describe('<FormFieldWrapper />', () => {
  it('renders the FormFieldWrapper', () => {
    const { getByText } = render(<FormFieldWrapper>Render Text</FormFieldWrapper>);

    expect(getByText('Render Text')).toBeTruthy();
  })
})
