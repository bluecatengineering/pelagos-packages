import {useState} from 'react';
import {shallow} from 'enzyme';

import PasswordInput from '../../src/formFields/PasswordInput';

jest.unmock('../../src/formFields/PasswordInput');

describe('PasswordInput', () => {
	describe('rendering', () => {
		it('renders expected elements', () => {
			const wrapper = shallow(
				<PasswordInput
					id="test"
					name="name"
					value="value"
					placeholder="placeholder"
					maxLength={10}
					required
					onChange={jest.fn()}
				/>
			);
			expect(wrapper.getElement()).toMatchSnapshot();
		});

		it('renders an empty value when value is null', () => {
			const wrapper = shallow(<PasswordInput id="test" value={null} onChange={jest.fn()} />);
			expect(wrapper.getElement()).toMatchSnapshot();
		});

		it('renders expected elements when optional properties are set', () => {
			const wrapper = shallow(
				<PasswordInput
					id="test"
					className="TestClass"
					name="name"
					value="value"
					placeholder="placeholder"
					maxLength={10}
					error
					onChange={jest.fn()}
				/>
			);
			expect(wrapper.getElement()).toMatchSnapshot();
		});

		it('renders expected elements when type is text', () => {
			useState.mockReturnValueOnce(['text']);
			const wrapper = shallow(
				<PasswordInput
					id="test"
					name="name"
					value="value"
					placeholder="placeholder"
					maxLength={10}
					required
					onChange={jest.fn()}
				/>
			);
			expect(wrapper.getElement()).toMatchSnapshot();
		});
	});

	describe('behaviour', () => {
		it('calls onChange when a change event is fired', () => {
			const onChange = jest.fn();
			const event = {target: {value: 'test'}};
			const wrapper = shallow(<PasswordInput onChange={onChange} />);
			wrapper.find('[as="input"]').simulate('change', event);
			expect(onChange.mock.calls).toEqual([['test']]);
		});

		it('calls setType when the button is clicked', () => {
			const setType = jest.fn();
			useState.mockReturnValueOnce(['password', setType]);
			const wrapper = shallow(<PasswordInput onChange={jest.fn()} />);
			wrapper.find('IconButton').simulate('click');
			expect(setType.mock.calls).toEqual([[expect.any(Function)]]);

			const callback = setType.mock.calls[0][0];
			expect(callback('password')).toBe('text');
			expect(callback('text')).toBe('password');
		});
	});
});
