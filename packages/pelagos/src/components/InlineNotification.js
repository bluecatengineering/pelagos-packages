import {useLayoutEffect, useRef, useState} from 'react';
import PropTypes from 'prop-types';
import {t} from '@bluecateng/l10n.macro';
import CheckmarkFilled from '@carbon/icons-react/es/CheckmarkFilled';
import Close from '@carbon/icons-react/es/Close';
import InformationFilled from '@carbon/icons-react/es/InformationFilled';
import WarningFilled from '@carbon/icons-react/es/WarningFilled';
import ErrorFilled from '@carbon/icons-react/es/ErrorFilled';

import addResizeObserver from '../functions/addResizeObserver';

import Button from './Button';

import './InlineNotification.less';

const icons = {
	success: CheckmarkFilled,
	info: InformationFilled,
	warning: WarningFilled,
	error: ErrorFilled,
};

// below this width (in rem) the action button wraps under the text
const WRAP_WIDTH = 30;

const isNarrow = (width) => width < WRAP_WIDTH * parseFloat(getComputedStyle(document.documentElement).fontSize);

/**
 * A notification to be used inside other components.
 * If `onClose`, or both `onAction` and `actionText`, are specified it behaves as an inline notification,
 * otherwise it behaves as a callout.
 */
const InlineNotification = ({className, type, title, text, actionText, onAction, onClose, ...props}) => {
	const Icon = icons[type];
	const ref = useRef(null);
	const [narrow, setNarrow] = useState(false);
	const hasAction = !!(onAction && actionText);
	const inline = !!(hasAction || onClose);

	useLayoutEffect(() => {
		if (!hasAction) return undefined;
		const element = ref.current;
		setNarrow(isNarrow(element.getBoundingClientRect().width));
		return addResizeObserver(element, (_, entry) => setNarrow(isNarrow(entry.borderBoxSize[0].inlineSize)));
	}, [hasAction]);

	return (
		<div
			role={hasAction ? 'alert' : onClose ? 'status' : undefined}
			{...props}
			className={`InlineNotification InlineNotification--${type}${inline ? ' InlineNotification--inline' : ''}${
				hasAction && narrow ? ' InlineNotification--narrow' : ''
			}${className ? ` ${className}` : ''}`}
			ref={ref}>
			<Icon className="InlineNotification__icon" size={20} />
			<div className="InlineNotification__wrapper">
				{title && <span className="InlineNotification__title">{title}</span>}
				<span>{text}</span>
			</div>
			{hasAction && (
				<Button className="InlineNotification__action" size="small" type="ghost" text={actionText} onClick={onAction} />
			)}
			{onClose && (
				<button className="InlineNotification__close" type="button" aria-label={t`Dismiss`} onClick={onClose}>
					<Close size={20} />
				</button>
			)}
		</div>
	);
};

InlineNotification.propTypes = {
	/** The component class name(s). */
	className: PropTypes.string,
	/** The notification type. When used as callout (no action or close button), only `info` and `warning` are valid. */
	type: PropTypes.oneOf(['success', 'info', 'warning', 'error']).isRequired,
	/** The notification title. */
	title: PropTypes.string,
	/** The notification text. */
	text: PropTypes.node.isRequired,
	/** The action button text. The action button is displayed only if this and `onAction` are set. */
	actionText: PropTypes.string,
	/** Function invoked when the action button is clicked. The action button is displayed only if this and `actionText` are set. */
	onAction: PropTypes.func,
	/** Function invoked when the close button is clicked. If set, a close button is displayed. */
	onClose: PropTypes.func,
};

export default InlineNotification;
