import type {FunctionComponent, HTMLProps, MouseEventHandler, ReactNode} from 'react';

interface InlineNotificationProps extends HTMLProps<HTMLDivElement> {
	/** The component class name(s). */
	className?: string;
	/** The notification type. When used as callout (no action or close button), only `info` and `warning` are valid. */
	type: 'success' | 'info' | 'warning' | 'error';
	/** The notification title. */
	title?: string;
	/** The notification text. */
	text: ReactNode;
	/** The action button text. The action button is displayed only if this and `onAction` are set. */
	actionText?: string;
	/** Function invoked when the action button is clicked. The action button is displayed only if this and `actionText` are set. */
	onAction?: MouseEventHandler<HTMLButtonElement>;
	/** Function invoked when the close button is clicked. If set, a close button is displayed. */
	onClose?: MouseEventHandler<HTMLButtonElement>;
}

/**
 * A notification to be used inside other components.
 * If `onClose`, or both `onAction` and `actionText`, are specified it behaves as an inline notification,
 * otherwise it behaves as a callout.
 */
declare const InlineNotification: FunctionComponent<InlineNotificationProps>;
export default InlineNotification;
