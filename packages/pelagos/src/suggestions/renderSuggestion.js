import Suggestion from './Suggestion';

/**
 * Renders a suggestion.
 * @param {{name: string, description: string}} suggestion the suggestion.
 * @returns {JSX.Element}
 */
export default ({name, description}) => <Suggestion name={name} description={description} />;
