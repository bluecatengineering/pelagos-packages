import type {FunctionComponent, HTMLProps} from 'react';

interface PasswordInputProps extends Omit<HTMLProps<HTMLInputElement>, 'value' | 'onChange'> {
	/** The component ID. */
	id?: string;
	/** The component class name(s). */
	className?: string;
	/** The input name. */
	name?: string;
	/** The auto-complete option. */
	autoComplete?: string;
	/** The field value. */
	value?: number | string | null;
	/** The placeholder text. */
	placeholder?: string;
	/** The maximum text length. */
	maxLength?: number;
	/** Whether the field focused on display. */
	autoFocus?: boolean;
	/** Whether the field is disabled. */
	disabled?: boolean;
	/** Whether the field is required. */
	required?: boolean;
	/** Whether the component is in error. */
	error?: boolean;
	/** The placement of the tooltip relative to the button. */
	tooltipPlacement?: 'bottom' | 'left' | 'right' | 'top';
	/** Function invoked when the value changes. */
	onChange: (value: string) => void;
}

/** A password input. */
declare const PasswordInput: FunctionComponent<PasswordInputProps>;
export default PasswordInput;
