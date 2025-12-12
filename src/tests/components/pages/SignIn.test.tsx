import { shallow } from 'enzyme'
import { Formik } from 'formik'
import { useTheme } from '../../../hooks/useTheme'
import Button from '../../../components/atoms/Button'
import ContentContainer from '../../../components/atoms/ContentContainer'
import FormField from '../../../components/molecules/FormField'
import SignIn from '../../../components/pages/SignIn'
import { fireEvent, render, waitFor } from '@testing-library/react';

jest.mock('../../../hooks/useTheme')

describe('SignIn', () => {
  beforeEach(() => {
    (useTheme as jest.Mock).mockReturnValue({
      colors: { black: '#000000' },
      fonts: { tertiary: 'primary_medium' },
      fontSizes: [12, 14, 16, 18, 20],
    });
  })

  it('render sign in page', () => {
    const wrapper = shallow(<SignIn />)

    expect(wrapper.find(ContentContainer)).toHaveLength(1)

    let formik = wrapper.find(Formik)

    expect(formik).toHaveLength(1)
    expect(formik.prop('initialErrors')).toBeUndefined()
    expect(formik.prop('initialValues')).toEqual({ 'email': '', 'password': '' })

    expect(formik.dive().find(Button)).toHaveLength(1)
    expect(formik.dive().find(Button).text()).toEqual('Sign In')

    expect(formik.dive().find(FormField)).toHaveLength(2)

    expect(formik.dive().find(FormField).at(0).prop('name')).toEqual('email')
    expect(formik.dive().find(FormField).at(1).prop('name')).toEqual('password')
  })

  it('check change event in sign in page', async () => {
    const wrapper = render(<SignIn />);

    const emailInput: HTMLInputElement | null = wrapper.container.querySelector('input[name="email"]');
    const passwordInput: HTMLInputElement | null = wrapper.container.querySelector('input[name="password"]');

    await waitFor(() => {
      if (emailInput) {
        fireEvent.change(emailInput, { target: { value: "john@gmail.com" } });
      }
    });

    await waitFor(() => {
      if (passwordInput) {
        fireEvent.change(passwordInput, { target: { value: "password" } });
      }
    });

    expect(emailInput?.value).toBe("john@gmail.com");
    expect(passwordInput?.value).toBe("password");
  })
})
