import {useCallback, useEffect, useRef, useState} from 'react';
import {createPortal} from 'react-dom';
import PropTypes from 'prop-types';
import {t} from '@bluecateng/l10n.macro';
import CalendarIcon from '@carbon/icons-react/es/Calendar';

import Layer from '../components/Layer';
import Calendar from '../components/Calendar';
import IconButton from '../components/IconButton';
import useLayer from '../hooks/useLayer';
import useSelectPositioner from '../hooks/useSelectPositioner';
import createPopUpTrap from '../functions/createPopUpTrap';

import './DateInput.less';

/** A date input. */
const DateInput = ({className, value, disabled, error, format, parse, onChange, ...props}) => {
	const wrapperRef = useRef(null);
	const buttonRef = useRef(null);
	const popUpRef = useRef(null);

	const level = useLayer();

	const [calendarTime, setCalendarTime] = useState(null);
	const handleInputChange = useCallback((event) => onChange(event.target.value), [onChange]);
	const handleButtonClick = useCallback(() => {
		// this is called only when the calendar is *not* visible
		setCalendarTime(parse(value) ?? new Date().setHours(0, 0, 0, 0));
	}, [parse, value]);
	const handleCalendarChange = useCallback(
		(time) => {
			onChange(format(time));
			setCalendarTime(null);
		},
		[format, onChange]
	);

	useSelectPositioner(calendarTime !== null, wrapperRef, popUpRef, {changePopUpWidth: false});

	useEffect(() => {
		if (calendarTime === null) {
			return undefined;
		}

		const trap = createPopUpTrap(popUpRef.current, buttonRef.current, {
			initialFocus: '.Calendar [tabindex="0"]',
			onDeactivate: () => setCalendarTime(null),
		});
		trap.activate();
		return trap.deactivate;
	}, [calendarTime]);

	return (
		<div className={`DateInput${className ? ` ${className}` : ''}`} ref={wrapperRef}>
			<Layer
				{...props}
				as="input"
				className="DateInput__input"
				type="text"
				value={value}
				disabled={disabled}
				aria-invalid={error}
				onChange={handleInputChange}
			/>
			<IconButton
				className="DateInput__icon"
				icon={CalendarIcon}
				disabled={disabled}
				aria-label={value ? t`Change date, ${value}` : t`Choose date`}
				onClick={handleButtonClick}
				ref={buttonRef}
			/>
			{calendarTime !== null &&
				createPortal(
					<Layer className="DateInput__popUp" level={level + 1} ref={popUpRef}>
						<Calendar value={calendarTime} onChange={handleCalendarChange} />
					</Layer>,
					document.fullscreenElement || document.body
				)}
		</div>
	);
};

DateInput.propTypes = {
	/** The component class name(s). */
	className: PropTypes.string,
	/** The field value. */
	value: PropTypes.string,
	/** The placeholder text. */
	placeholder: PropTypes.string,
	/** Whether the field should be focused on display. */
	autoFocus: PropTypes.bool,
	/** Whether the field is disabled. */
	disabled: PropTypes.bool,
	/** Whether the component is in error. */
	error: PropTypes.bool,
	/** Function invoked to format the date selected form the calendar. */
	format: PropTypes.func,
	/** Function invoked to parse the value to pass to the calendar, must return null if the value is not valid. */
	parse: PropTypes.func,
	/** Function invoked when the value changes. */
	onChange: PropTypes.func,
};

export default DateInput;
