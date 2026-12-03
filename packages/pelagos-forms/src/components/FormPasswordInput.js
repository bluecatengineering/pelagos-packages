import {PasswordInputField} from '@bluecateng/pelagos';
import {connect} from '@bluecateng/auto-forms';

export default connect(PasswordInputField, ({value, error, setValue}) => ({
	value,
	error,
	onChange: setValue,
}));
