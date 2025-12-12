import React from 'react';
import { mount } from 'enzyme';
import { useTheme } from '../../../hooks/useTheme'
import GeneralErrorModal from '../../../components/molecules/GeneralErrorModal'
import { Text } from '../../../components/elements';
import Button from '../../../components/atoms/Button';

jest.mock('../../../hooks/useTheme')

describe('GeneralErrorModal', () => {
  beforeEach(() => {
    (useTheme as jest.Mock).mockReturnValue({
      colors: { black: '#000000' },
      fonts: { tertiary: 'primary_medium' },
      fontSizes: [12, 14, 16, 18, 20, 22, 24, 26, 28],
    });
  })

  it('render without crashing', () => {
    const wrapper = mount(
      <GeneralErrorModal open={true} setOpen={() => {}} retryData={{ open: false, func: () => {} }} />
    );

    expect(wrapper.props().open).toEqual(true);
    wrapper.setProps({ open: false });
    expect(wrapper.props().open).toEqual(false);
    wrapper.setProps({ retryData: { open: true } });
    expect(wrapper.props().retryData.open).toEqual(true);

    expect(wrapper.find(Button)).toHaveLength(1);
    expect(wrapper.find(Text)).toHaveLength(3);
    expect(wrapper.find(Text).at(0).text()).toEqual('Oops... something went wrong.');
    expect(wrapper.find(Text).at(1).text()).toEqual('We were unable to complete your task.');
    expect(wrapper.find(Text).at(2).text()).toContain('Try again');
  });
})
