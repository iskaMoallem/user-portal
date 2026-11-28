import { PASSWORD_REQUIREMENTS } from '../../../validation/passwordRules';
import './PasswordRequirements.css';

const PASSWORD_REQUIREMENTS_TITLE = 'דרישות הסיסמה:';

function buildRequirementItem(requirement, password) {
  const isMet = requirement.isMetBy(password);
  const statusClassName = isMet ? 'requirement-met' : 'requirement-unmet';
  const statusSymbol = isMet ? '✓' : '✗';
  return (
    <li key={requirement.description} className={statusClassName}>
      {statusSymbol} {requirement.description}
    </li>
  );
}

function PasswordRequirements({ password }) {
  const requirementItems = PASSWORD_REQUIREMENTS.map((requirement) =>
    buildRequirementItem(requirement, password),
  );

  return (
    <div className="password-requirements">
      <p className="password-requirements-title">{PASSWORD_REQUIREMENTS_TITLE}</p>
      <ul className="password-requirements-list">{requirementItems}</ul>
    </div>
  );
}

export default PasswordRequirements;
