import { PASSWORD_REQUIREMENTS } from './passwordRequirementsList';
import './PasswordRequirements.css';

function PasswordRequirements({ password }) {
  const requirementItems = PASSWORD_REQUIREMENTS.map((requirement) => {
    const isMet = requirement.isMetBy(password);
    const statusClassName = isMet ? 'requirement-met' : 'requirement-unmet';
    const statusSymbol = isMet ? '✓' : '✗';
    return (
      <li key={requirement.description} className={statusClassName}>
        {statusSymbol} {requirement.description}
      </li>
    );
  });

  return <ul className="password-requirements">{requirementItems}</ul>;
}

export default PasswordRequirements;
