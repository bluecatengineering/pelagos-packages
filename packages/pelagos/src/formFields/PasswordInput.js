import {useCallback, useState} from 'react';
import PropTypes from 'prop-types';
import {t} from '@bluecateng/l10n.macro';
import View from '@carbon/icons-react/es/View';
import ViewOff from '@carbon/icons-react/es/ViewOff';

import Layer from '../components/Layer';
import IconButton from '../components/IconButton';

import './PasswordInput.less';

/** A password input. */
const PasswordInput = ({
	className,
	value,
	disabled,
	required,
	error,
	tooltipPlacement = 'bottom',
	onChange,
	...props
}) => {
	const [type, setType] = useState('password');
	const handleChange = useCallback((event) => onChange(event.target.value), [onChange]);
	const handleButtonClick = useCallback(() => setType((type) => (type === 'password' ? 'text' : 'password')), []);
	const buttonLabel = type === 'password' ? t`Show password` : t`Hide password`;
	return (
		<div className={`PasswordInput${className ? ` ${className}` : ''}`}>
			<Layer
				{...props}
				as="input"
				className="PasswordInput__input"
				type={type}
				value={value ?? ''}
				disabled={disabled}
				aria-required={required}
				aria-invalid={error}
				onChange={handleChange}
			/>
			<IconButton
				className="PasswordInput__icon"
				icon={type === 'password' ? View : ViewOff}
				aria-label={buttonLabel}
				tooltipText={buttonLabel}
				tooltipPlacement={tooltipPlacement}
				disabled={disabled}
				onClick={handleButtonClick}
			/>
		</div>
	);
};

PasswordInput.propTypes = {
	/** The component ID. */
	id: PropTypes.string,
	/** The component class name(s). */
	className: PropTypes.string,
	/** The input name. */
	name: PropTypes.string,
	/** The auto-complete option. */
	autoComplete: PropTypes.string,
	/** The field value. */
	value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
	/** The placeholder text. */
	placeholder: PropTypes.string,
	/** The maximum text length. */
	maxLength: PropTypes.number,
	/** Whether the field focused on display. */
	autoFocus: PropTypes.bool,
	/** Whether the field is disabled. */
	disabled: PropTypes.bool,
	/** Whether the field is required. */
	required: PropTypes.bool,
	/** Whether the component is in error. */
	error: PropTypes.bool,
	/** The placement of the tooltip relative to the button. */
	tooltipPlacement: PropTypes.oneOf(['left', 'right', 'top', 'bottom']),
	/** Function invoked when the value changes. */
	onChange: PropTypes.func.isRequired,
};

export default PasswordInput;
