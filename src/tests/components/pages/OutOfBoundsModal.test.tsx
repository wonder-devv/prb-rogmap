import React from 'react'
import { shallow } from 'enzyme';
import { useTheme } from '../../../hooks/useTheme'
import OutOfBoundsModal from '../../../components/pages/OutOfBoundsModal'
import ReactModal from 'react-modal'

jest.mock('../../../hooks/useTheme')

describe('OutOfBoundsModal', () => {
  beforeEach(() => {
    (useTheme as jest.Mock).mockReturnValue({
      colors: { black: '#000000' },
      fonts: { tertiary: 'primary_medium' },
      fontSizes: [12, 14, 16, 18, 20, 22, 24, 26, 28],
    });
  })

  it('render page without crashing', () => {
    const wrapper = shallow(<OutOfBoundsModal />);

    expect(wrapper.find(ReactModal)).toHaveLength(1);
    expect(wrapper.find(ReactModal).prop('isOpen')).toEqual(true);
    expect(wrapper.find(ReactModal).prop('shouldCloseOnOverlayClick')).toEqual(true);
    expect(wrapper.find('h1').at(0).text()).toEqual('Hello There!');
    expect(wrapper.find('p')).toHaveLength(2);
  });
})
