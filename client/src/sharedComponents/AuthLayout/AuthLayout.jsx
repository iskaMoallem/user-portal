import { Link } from 'react-router-dom';
import './AuthLayout.css';

function AuthLayout({ title, switchLink, children }) {
  const switchLinkElement = switchLink ? (
    <p>
      {switchLink.question} <Link to={switchLink.path}>{switchLink.linkText}</Link>
    </p>
  ) : null;

  return (
    <div className="auth-layout">
      <h1>{title}</h1>
      {children}
      {switchLinkElement}
    </div>
  );
}

export default AuthLayout;
