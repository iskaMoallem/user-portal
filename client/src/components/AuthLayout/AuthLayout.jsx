import './AuthLayout.css';

function AuthLayout({ title, children }) {
  return (
    <div className="auth-layout">
      <h1>{title}</h1>
      {children}
    </div>
  );
}

export default AuthLayout;
