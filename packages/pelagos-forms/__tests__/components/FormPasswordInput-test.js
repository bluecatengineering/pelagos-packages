import {connect} from '@bluecateng/auto-forms';
import {PasswordInputField} from '@bluecateng/pelagos';

jest.unmock('../../src/components/FormPasswordInput');

describe('FormPasswordInput', () => {
	it('maps state', () => {
		const value = 'value';
		const error = 'error';
		const setValue = jest.fn();

		connect.mockReturnValue('connect');
		expect(require('../../src/components/FormPasswordInput').default).toBe('connect');

		expect(connect.mock.calls).toEqual([[PasswordInputField, expect.any(Function)]]);

		const mapState = connect.mock.calls[0][1];
		const result = mapState({value, error, setValue});
		expect(result).toEqual({value, error, onChange: expect.any(Function)});

		result.onChange('value');
		expect(setValue.mock.calls).toEqual([['value']]);
	});
});
