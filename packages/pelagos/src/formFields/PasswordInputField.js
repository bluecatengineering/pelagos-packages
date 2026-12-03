import PropTypes from 'prop-types';

import useRandomId from '../hooks/useRandomId';

import FieldWrapper from './FieldWrapper';
import PasswordInput from './PasswordInput';

/** A password input form field. */
const PasswordInputField = ({id, className, label, required, helperText, error, onChange, ...props}) => {
	id = useRandomId(id);
	const helperId = `${id}-helper`;
	return (
		<FieldWrapper
			className={`PasswordInputField${className ? ` ${className}` : ''}`}
			htmlFor={id}
			label={label}
			required={required}
			helperId={helperId}
			helperText={helperText}
			error={error}>
			<PasswordInput
				{...props}
				id={id}
				required={required}
				error={!!error}
				aria-describedby={helperId}
				onChange={onChange}
			/>
		</FieldWrapper>
	);
};

PasswordInputField.propTypes = {
	/** The component ID. */
	id: PropTypes.string,
	/** The component class name(s). */
	className: PropTypes.string,
	/** The label text. */
	label: PropTypes.string.isRequired,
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
	/** Additional information for the field. */
	helperText: PropTypes.string,
	/** The error text. */
	error: PropTypes.string,
	/** The placement of the tooltip relative to the button. */
	tooltipPlacement: PropTypes.oneOf(['left', 'right', 'top', 'bottom']),
	/** Function invoked when the value changes. */
	onChange: PropTypes.func.isRequired,
};

export default PasswordInputField;
