import {useState} from 'react';
import {action} from 'storybook/actions';

import WithLayers from '../../templates/WithLayers';

import PasswordInputField from './PasswordInputField';

const handleChange = action('onChange');

export default {
	title: 'Components/PasswordInputField',
	component: PasswordInputField,
	render: (args) => {
		const [value, setValue] = useState(args.value);
		return <PasswordInputField {...args} value={value} onChange={setValue} />;
	},
};

export const Default = {
	args: {label: 'Default', value: 'Alpha', helperText: 'Helper text'},
};

export const Empty = {
	args: {label: 'Empty', placeholder: 'Placeholder'},
};

export const Required = {
	args: {label: 'Required', required: true},
};

export const Disabled = {
	args: {label: 'Disabled', value: 'Alpha', disabled: true},
};

export const ReadOnly = {
	args: {label: 'Read-Only', value: 'Alpha', readOnly: true},
};

export const Error = {
	args: {label: 'Error', value: 'Alpha', required: true, error: 'Error message'},
};

export const _WithLayers = {
	render: () => (
		<WithLayers>
			{() => <PasswordInputField label="Label" value="Alpha" helperText="Helper text" onChange={handleChange} />}
		</WithLayers>
	),
	parameters: {
		controls: {hideNoControlsWarning: true},
	},
};
