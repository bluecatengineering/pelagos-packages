import {fn} from 'storybook/test';

import text from '../../stories/LoremIpsum';

import InlineNotification from './InlineNotification';

export default {
	title: 'Components/InlineNotification',
	component: InlineNotification,
	// the handlers change the behaviour, so they must only be set by the stories which need them
	parameters: {actions: {argTypesRegex: null}},
};

export const CalloutInfo = {
	args: {type: 'info', title: 'Info', text},
};

export const CalloutWarning = {
	args: {type: 'warning', title: 'Warning', text},
};

export const CalloutWithLink = {
	args: {
		type: 'warning',
		title: 'Limited resources',
		text: (
			<>
				Creating a report will reduce your resource <a href="#">availability</a>.
			</>
		),
	},
};

export const InlineWithClose = {
	args: {
		type: 'success',
		title: 'Server instance created',
		text: 'The server instance has been created.',
		onClose: fn(),
	},
};

export const InlineWithAction = {
	args: {type: 'error', title: 'Error', text, actionText: 'View details', onAction: fn()},
};

export const InlineWithActionAndClose = {
	args: {
		type: 'success',
		title: 'Server instance created',
		text: 'The server instance has been created.',
		actionText: 'View server',
		onAction: fn(),
		onClose: fn(),
	},
};

export const InlineNarrow = {
	...InlineWithActionAndClose,
	decorators: [(Story) => <div style={{width: '24rem'}}>{Story()}</div>],
};
