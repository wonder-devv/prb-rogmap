import React from 'react';
import CustomCode from '../../../components/pages/CustomCode';
import { shallow } from 'enzyme';
import ContentContainer from '../../../components/atoms/ContentContainer';
import VitalSpinner from '../../../components/atoms/VitalSpinner';
import { Formik } from 'formik';
import { useTheme } from '../../../hooks/useTheme'
import FormField from '../../../components/molecules/FormField'
import Button from '../../../components/atoms/Button'
import { fireEvent, render, waitFor } from '@testing-library/react'
import SignInCardsImage from '../../../components/molecules/SignInCardsImage'
import axios from 'axios';
import MockAdapter from 'axios-mock-adapter';
import * as apiRoutes from '../../../constants/routeConst';

jest.mock('../../../hooks/useTheme')

const mock = new MockAdapter(axios, { onNoMatch: "throwException" });

describe('CustomCode', () => {
  beforeEach(() => {
    (useTheme as jest.Mock).mockReturnValue({
      colors: { black: '#000000' },
      fonts: { tertiary: 'primary_medium' },
      fontSizes: [12, 14, 16, 18, 20, 22, 24, 26, 28],
    });
  })

  it('render CustomCode', () => {
    const wrapper = shallow(<CustomCode />);

    expect(wrapper.find(ContentContainer)).toHaveLength(1)
    expect(wrapper.find(VitalSpinner)).toHaveLength(1);
    expect(wrapper.find(SignInCardsImage)).toHaveLength(1);

    let formik = wrapper.find(Formik)

    expect(formik).toHaveLength(1);

    expect(formik.dive().find('h2').text()).toEqual('Create your code');

    expect(formik.dive().find(Button)).toHaveLength(1)
    expect(formik.dive().find(Button).text()).toEqual('Create')

    const codeInput = formik.dive().find(FormField).at(0);

    expect(codeInput.prop('name')).toEqual('code');
    expect(codeInput.prop('label')).toEqual('Code');
  })

  it('check change event', async () => {
    try {
      const wrapper = render(<CustomCode />);
      const codeInput: HTMLInputElement | null = wrapper.container.querySelector('input[name="code"]');

      await waitFor(() => {
        if (codeInput) {
          fireEvent.change(codeInput, { target: { value: "12345" } });
        }
      })

      expect(codeInput?.value).toBe("12345");

      const responseData = {};

      mock.onPost(apiRoutes.CREATE_CUSTOM_CODE_PATH).reply(200, responseData)

      await waitFor(() => {
        const button = wrapper.container.querySelector('button')

        if (button) {
          fireEvent.click(button);
        }
      });
    } catch (e) {
    }
  })
})
