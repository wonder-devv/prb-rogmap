import React from 'react';
import { shallow } from 'enzyme';
import Analytics from '../../../components/pages/Analytics'
import VitalSpinner from '../../../components/atoms/VitalSpinner'
import AnalyticsTable from '../../../components/molecules/AnalyticsTable'

describe('Analytics', () => {
  it('render analytics page without crashing', () => {
    const wrapper = shallow(<Analytics />);

    expect(wrapper.find(VitalSpinner)).toHaveLength(1);
    expect(wrapper.find(AnalyticsTable)).toHaveLength(1);
  });
})
