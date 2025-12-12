import React from 'react';
import { mount } from 'enzyme';
import { useTheme } from '../../../hooks/useTheme'
import ResetPasswordSuccessModal from '../../../components/molecules/ResetPasswordSuccessModal'
import Icon from '../../../components/atoms/Icon';
import { Text } from '../../../components/elements';
import Button from '../../../components/atoms/Button';

jest.mock('../../../hooks/useTheme')

describe('ResetPasswordSuccessModal', () => {
  beforeEach(() => {
    (useTheme as jest.Mock).mockReturnValue({
      colors: { black: '#000000' },
      fonts: { tertiary: 'primary_medium' },
      fontSizes: [12, 14, 16, 18, 20, 22, 24, 26, 28],
    });
  })

  it('render without crashing', () => {
    const wrapper = mount(
      <ResetPasswordSuccessModal open={true} onClose={() => {}} setOpen={() => {}} />
    );

    expect(wrapper.props().open).toEqual(true);
    wrapper.setProps({ open: false });
    expect(wrapper.props().open).toEqual(false);

    expect(wrapper.find(Button)).toHaveLength(1);
    expect(wrapper.find(Icon)).toHaveLength(2);
    expect(wrapper.find(Text)).toHaveLength(3);
    expect(wrapper.find(Text).at(0).text()).toEqual('Get a new password.');
    expect(wrapper.find(Text).at(1).text()).toEqual('We sent a temporary password to your email. Please login with your new password.');
    expect(wrapper.find(Text).at(2).text()).toEqual('Ok');
  });
})
