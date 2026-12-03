import {shallow} from 'enzyme';

import PasswordInputField from '../../src/formFields/PasswordInputField';
import useRandomId from '../../src/hooks/useRandomId';

jest.unmock('../../src/formFields/PasswordInputField');

useRandomId.mockReturnValue('random-id');

describe('PasswordInputField', () => {
	describe('rendering', () => {
		it('renders expected elements', () => {
			const wrapper = shallow(
				<PasswordInputField
					id="test"
					label="Label"
					name="name"
					value="value"
					placeholder="placeholder"
					maxLength={10}
					required
					helperText="Helper text"
					onChange={jest.fn()}
				/>
			);
			expect(wrapper.getElement()).toMatchSnapshot();
			expect(useRandomId.mock.calls).toEqual([['test']]);
		});

		it('renders expected elements when optional properties are set', () => {
			const wrapper = shallow(
				<PasswordInputField
					id="test"
					className="TestClass"
					label="Label"
					name="name"
					value="value"
					placeholder="placeholder"
					maxLength={10}
					error="Error"
					onChange={jest.fn()}
				/>
			);
			expect(wrapper.getElement()).toMatchSnapshot();
		});
	});
});
