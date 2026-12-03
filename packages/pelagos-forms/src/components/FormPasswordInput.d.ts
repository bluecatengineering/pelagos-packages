import type {ComponentType} from 'react';
import type {PasswordInputFieldProps} from '@bluecateng/pelagos';

export interface FormPasswordInputProps extends Omit<PasswordInputFieldProps, 'value' | 'error' | 'onChange'> {
	/** The form field name used by auto-forms connect HOC */
	name: string;
}

/**
 * A form-connected PasswordInputField whose value is managed by auto-forms.
 */
declare const FormPasswordInput: ComponentType<FormPasswordInputProps>;
export default FormPasswordInput;
