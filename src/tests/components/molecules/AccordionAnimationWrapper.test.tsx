import React from 'react';
import { mount } from 'enzyme';
import { useTheme } from '../../../hooks/useTheme'
import AccordionAnimationWrapper from '../../../components/molecules/AccordionAnimationWrapper'


jest.mock('../../../hooks/useTheme')

describe('HomepageContent', () => {
  beforeEach(() => {
    (useTheme as jest.Mock).mockReturnValue({
      colors: { black: '#000000' },
      fonts: { tertiary: 'primary_medium' },
      fontSizes: [12, 14, 16, 18, 20, 22, 24, 26, 28],
    });
  })

  it('render without crashing', () => {
    const wrapper = mount(
      <AccordionAnimationWrapper open={true} baseDuration={200}>
        <h1>Hello</h1>
      </AccordionAnimationWrapper>
    );

    expect(wrapper.props().open).toEqual(true);
    expect(wrapper.props().baseDuration).toEqual(200);

    wrapper.setProps({ open: false });
    expect(wrapper.props().open).toEqual(false);
    wrapper.setProps({ baseDuration: 300 });
    expect(wrapper.props().baseDuration).toEqual(300);


    expect(wrapper.find('h1').text()).toEqual('Hello');
  });
})
