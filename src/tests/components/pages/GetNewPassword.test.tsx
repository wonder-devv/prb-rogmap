import { shallow } from 'enzyme'
import { Formik } from 'formik'
import Button from '../../../components/atoms/Button'
import ContentContainer from '../../../components/atoms/ContentContainer'
import FormField from '../../../components/molecules/FormField'
import GetNewPassword from '../../../components/pages/GetNewPassword'
import { fireEvent, render, waitFor } from '@testing-library/react';
import { useTheme } from '../../../hooks/useTheme'
import VitalSpinner from '../../../components/atoms/VitalSpinner'

jest.mock('../../../hooks/useTheme')

describe('GetNewPassword', () => {
  beforeEach(() => {
    (useTheme as jest.Mock).mockReturnValue({
      colors: { black: '#000000' },
      fonts: { tertiary: 'primary_medium' },
      fontSizes: [12, 14, 16, 18, 20, 22, 24, 26, 28],
    });
  })

  it('render get new password page', () => {
    const wrapper = shallow(
      <GetNewPassword />
    )

    expect(wrapper.find(ContentContainer)).toHaveLength(1)
    expect(wrapper.find(VitalSpinner)).toHaveLength(1);

    let formik = wrapper.find(Formik)

    expect(formik).toHaveLength(1)
    expect(formik.prop('initialErrors')).toBeUndefined()
    expect(formik.prop('initialValues')).toEqual({ 'email': '' })

    expect(formik.dive().find(Button)).toHaveLength(1)
    expect(formik.dive().find(Button).text()).toEqual('Send')

    expect(formik.dive().find(FormField)).toHaveLength(1)

    expect(formik.dive().find(FormField).at(0).prop('name')).toEqual('email')
  })

  it('check change event in get new password page', async () => {
    const wrapper = render(
      <GetNewPassword />
    );

    const emailInput: HTMLInputElement | null = wrapper.container.querySelector('input[name="email"]');

    await waitFor(() => {
      if (emailInput) {
        fireEvent.change(emailInput, { target: { value: "john@gmail.com" } });
      }
    });

    expect(emailInput?.value).toBe("john@gmail.com");
  })
})
