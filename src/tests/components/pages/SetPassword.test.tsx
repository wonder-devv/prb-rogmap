import { shallow } from 'enzyme'
import { Formik } from 'formik'
import Button from '../../../components/atoms/Button'
import ContentContainer from '../../../components/atoms/ContentContainer'
import FormField from '../../../components/molecules/FormField'
import SetPassword from '../../../components/pages/SetPassword'
import { fireEvent, render, waitFor } from '@testing-library/react';
import { useTheme } from '../../../hooks/useTheme'

jest.mock('../../../hooks/useTheme')

describe('SetPassword', () => {
  beforeEach(() => {
    (useTheme as jest.Mock).mockReturnValue({
      colors: { black: '#000000' },
      fonts: { tertiary: 'primary_medium' },
      fontSizes: [12, 14, 16, 18, 20, 22, 24, 26, 28],
    });
  })

  it('render set password page', () => {
    const wrapper = shallow(
      <SetPassword />
    )

    expect(wrapper.find(ContentContainer)).toHaveLength(1)

    let formik = wrapper.find(Formik)

    expect(formik).toHaveLength(1)
    expect(formik.prop('initialErrors')).toBeUndefined()
    expect(formik.prop('initialValues')).toEqual({ 'passwordConfirmation': '', 'password': '' })

    expect(formik.dive().find(Button)).toHaveLength(1)
    expect(formik.dive().find(Button).text()).toEqual('Confirm')

    expect(formik.dive().find(FormField)).toHaveLength(2)

    expect(formik.dive().find(FormField).at(0).prop('name')).toEqual('password')
    expect(formik.dive().find(FormField).at(1).prop('name')).toEqual('passwordConfirmation')
  })

  it('check change event in set password page', async () => {
    const wrapper = render(
      <SetPassword />
    );

    const passwordInput: HTMLInputElement | null = wrapper.container.querySelector('input[name="password"]');
    const passwordConfirmationInput: HTMLInputElement | null = wrapper.container.querySelector('input[name="passwordConfirmation"]');

    await waitFor(() => {
      if (passwordInput) {
        fireEvent.change(passwordInput, { target: { value: "password" } });
      }
    });

    await waitFor(() => {
      if (passwordConfirmationInput) {
        fireEvent.change(passwordConfirmationInput, { target: { value: "password" } });
      }
    });

    expect(passwordInput?.value).toBe("password");
    expect(passwordConfirmationInput?.value).toBe("password");
    expect(wrapper.getByText('8 characters -1 uppercase, 1 lower case, 1 special character, 1 number')).toBeTruthy();

    await waitFor(() => {
      if (passwordInput) {
        fireEvent.change(passwordInput, { target: { value: "Password!23" } });
      }
    });
    expect(passwordInput?.value).toBe("Password!23");
  })
})
