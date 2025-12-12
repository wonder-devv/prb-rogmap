import React from 'react';
import { mount } from 'enzyme';
import { useTheme } from '../../../hooks/useTheme'
import BetaUserLoginModal from '../../../components/molecules/BetaUserLoginModal'
import Icon from '../../../components/atoms/Icon';
import { Text } from '../../../components/elements';


jest.mock('../../../hooks/useTheme')

describe('BetaUserLoginModal', () => {
  beforeEach(() => {
    (useTheme as jest.Mock).mockReturnValue({
      colors: { black: '#000000' },
      fonts: { tertiary: 'primary_medium' },
      fontSizes: [12, 14, 16, 18, 20, 22, 24, 26, 28],
    });
  })

  it('render without crashing', () => {
    const wrapper = mount(
      <BetaUserLoginModal open={true} handleClose={() => {}} />
    );

    expect(wrapper.props().open).toEqual(true);
    wrapper.setProps({ open: false });
    expect(wrapper.props().open).toEqual(false);

    expect(wrapper.find(Icon)).toHaveLength(2);
    expect(wrapper.find(Text)).toHaveLength(3);
  });
})
